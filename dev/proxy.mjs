// 開発用：工房を手元で試すための小さなサーバー（本番＝Cloudflare Pages では使わない）。
// - http://127.0.0.1:8787/?devproxy=1 で工房を開く
// - /v1/messages への頼みを Anthropic へ中継し、そのときだけ手元の試し用キー（~/.anthropic-key）を付ける
// キーはこのファイルにも画面にも出さない。127.0.0.1 だけで待ち受ける。
// 使い方：node dev/proxy.mjs
import http from "node:http";
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const PORT = Number(process.env.PORT || 8787);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const KEY_FILE = process.env.KOUBOU_KEY_FILE || join(homedir(), ".anthropic-key");

function key() {
  return readFileSync(KEY_FILE, "utf8").trim();
}

// KOUBOU_MOCK=1 のとき：API を呼ばず、決まった返事を SSE で流す（画面の確かめ用・料金はかからない）。
function mockStream(res) {
  const html = `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>カウントダウン</title>
<style>body{font-family:sans-serif;text-align:center;padding:40px}#d{font-size:64px;font-weight:bold}</style></head>
<body><h1>入試まで</h1><div id="d"></div><p id="s"></p><script>
const t=new Date(2027,1,10);const n=new Date();n.setHours(0,0,0,0);
document.getElementById('d').textContent='あと '+Math.round((t-n)/864e5)+' 日';
try{localStorage.setItem('x','1');document.getElementById('s').textContent='保存できます';}
catch(e){document.getElementById('s').textContent='この画面では保存できません';}
<\/script></body></html>`;
  const text = "入試の日までの日数を大きく出すカウントダウンを作りました。\n\n```html\n" + html + "\n```";
  const ev = (type, data) => `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`;
  const out = [
    ev("message_start", { message: { id: "msg_mock", type: "message", role: "assistant", model: "claude-opus-5-5", content: [],
      usage: { input_tokens: 620, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 1 } } }),
    ev("content_block_start", { index: 0, content_block: { type: "thinking", thinking: "", signature: "" } }),
    ev("content_block_delta", { index: 0, delta: { type: "signature_delta", signature: "mocksig" } }),
    ev("content_block_stop", { index: 0 }),
    ev("content_block_start", { index: 1, content_block: { type: "text", text: "" } }),
    ...text.match(/[\s\S]{1,80}/g).map(t => ev("content_block_delta", { index: 1, delta: { type: "text_delta", text: t } })),
    ev("content_block_stop", { index: 1 }),
    ev("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 1450 } }),
    ev("message_stop", {}),
  ];
  res.writeHead(200, { "content-type": "text/event-stream" });
  let i = 0;
  const tick = () => { if (i < out.length) { res.write(out[i++]); setTimeout(tick, 15); } else res.end(); };
  tick();
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && (req.url === "/" || req.url.startsWith("/?") || req.url === "/index.html")) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      res.end(readFileSync(join(ROOT, "index.html")));
      return;
    }
    if (req.method === "POST" && req.url === "/v1/messages" && process.env.KOUBOU_MOCK === "1") {
      for await (const _ of req) { /* 読み捨て */ }
      mockStream(res);
      return;
    }
    if (req.method === "POST" && req.url === "/v1/messages") {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const upstream = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "anthropic-version": req.headers["anthropic-version"] || "2026-10-21",
          "x-api-key": key(),
        },
        body: Buffer.concat(chunks),
      });
      res.writeHead(upstream.status, { "content-type": upstream.headers.get("content-type") || "application/json" });
      for await (const c of upstream.body) res.write(c);
      res.end();
      console.log(new Date().toISOString(), "POST /v1/messages ->", upstream.status);
      return;
    }
    res.writeHead(404); res.end("not found");
  } catch (e) {
    console.error(e.message);
    if (!res.headersSent) res.writeHead(502, { "content-type": "application/json" });
    res.end(JSON.stringify({ type: "error", error: { type: "proxy_error", message: e.message } }));
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`工房（開発用）: http://127.0.0.1:${PORT}/?devproxy=1`);
});
