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

// KOUBOU_MOCK=1 で stream なしのとき（「API に直接投げる」画面）：決まった JSON を返す。
function mockJson(res, body) {
  const c0 = (body.messages && body.messages[0] && body.messages[0].content) || "";
  const user = typeof c0 === "string" ? c0 : c0.filter(b => b.type === "text").map(b => b.text).join("");
  const system = String(body.system || "");
  const send = (json) => { res.writeHead(200, { "content-type": "application/json" }); res.end(JSON.stringify(json)); };
  const base = (content, stop, usage) => ({ id: "msg_mock", type: "message", role: "assistant", model: body.model, content, stop_reason: stop, stop_sequence: null, usage });
  // ウェブの道具つき：1回目は検索して pause_turn、2回目でページを読み、出典つきで答える
  if (Array.isArray(body.tools) && body.tools.length) {
    if (body.messages.length === 1) {
      return send(base([
        { type: "server_tool_use", id: "srvtoolu_m1", name: "web_search", input: { query: "（模擬）検索の言葉" } },
        { type: "web_search_tool_result", tool_use_id: "srvtoolu_m1", content: [
          { type: "web_search_result", url: "https://example.com/a", title: "（模擬）ページA", encrypted_content: "x".repeat(500), page_age: "2026-12-01" },
          { type: "web_search_result", url: "https://example.org/b", title: "（模擬）ページB", encrypted_content: "y".repeat(500) },
        ] },
      ], "pause_turn", { input_tokens: 3000, output_tokens: 80, server_tool_use: { web_search_requests: 1 } }));
    }
    return send(base([
      { type: "server_tool_use", id: "srvtoolu_m2", name: "web_fetch", input: { url: "https://example.com/a" } },
      { type: "web_fetch_tool_result", tool_use_id: "srvtoolu_m2", content: { type: "web_fetch_result", url: "https://example.com/a", content: { type: "document", title: "（模擬）ページA", source: { type: "text", media_type: "text/plain", data: "z".repeat(300) } } } },
      { type: "text", text: "（模擬）調べた結果です。" },
      { type: "text", text: "日程は○月○日です。", citations: [{ type: "web_search_result_location", url: "https://example.com/a", title: "（模擬）ページA", cited_text: "…", encrypted_index: "e".repeat(200) }] },
    ], "end_turn", { input_tokens: 5000, output_tokens: 300, server_tool_use: { web_search_requests: 0, web_fetch_requests: 1 } }));
  }
  if (typeof c0 !== "string") {
    const imgs = c0.filter(b => b.type === "image").length, docs = c0.filter(b => b.type === "document").length;
    return send(base([{ type: "text", text: "（模擬）画像を " + imgs + " 枚・PDF を " + docs + " つ受け取りました。\n\n| 項目 | 値 |\n|---|---|\n| 例 | 123 |" }],
      "end_turn", { input_tokens: 1500 * (imgs + docs) + 50, output_tokens: 200 }));
  }
  let text;
  if (system.includes("分ける係"))text = JSON.stringify(["（模擬）その1の頼み", "（模擬）その2の頼み", "（模擬）その3の頼み"]);
  else if (system.includes("確認係")) text = "（模擬の確認）\n- 見つかりませんでした";
  else if (/SVG|図/.test(user)) text = "（模擬）図と表です。\n\n```svg\n<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 120\"><rect x=\"10\" y=\"60\" width=\"40\" height=\"50\" fill=\"#c0582b\"/><rect x=\"80\" y=\"30\" width=\"40\" height=\"80\" fill=\"#2e7d4f\"/><rect x=\"150\" y=\"10\" width=\"40\" height=\"100\" fill=\"#3b6db3\"/><image href=\"https://example.com/x.png\" width=\"10\" height=\"10\"/></svg>\n```\n\n```csv\n月,人数\n10月,12\n11月,18\n12月,25\n```";
  else text = "（模擬の返事・" + (body.model || "") + "）" + (system ?"［決まり：" + system.slice(0, 20) + "…］" : "") + "\n" + user.slice(0, 60);
  const json = {
    id: "msg_mock", type: "message", role: "assistant", model: body.model || "claude-opus-5-5",
    content: [{ type: "thinking", thinking: "", signature: "mocksig" }, { type: "text", text }],
    stop_reason: "end_turn", stop_sequence: null,
    usage: { input_tokens: Math.ceil((system.length + user.length) * 1.2) + 10, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 300 },
  };
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(json));
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && (req.url === "/" || req.url.startsWith("/?") || req.url === "/index.html")) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      res.end(readFileSync(join(ROOT, "index.html")));
      return;
    }
    if (req.method === "POST" && req.url === "/v1/messages" && process.env.KOUBOU_MOCK === "1") {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      let body = {};
      try { body = JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch {}
      // 「断られる試し」を含むと refusal を返す（断られたときの画面の確かめ用）
      if (JSON.stringify(body.messages || []).includes("断られる試し")) {
        if (body.stream) {
          const ev = (type, data) => `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`;
          res.writeHead(200, { "content-type": "text/event-stream" });
          res.end(ev("message_start", { message: { usage: { input_tokens: 50, output_tokens: 1 } } }) +
            ev("message_delta", { delta: { stop_reason: "refusal" }, usage: { output_tokens: 5 } }) + ev("message_stop", {}));
        } else {
          res.writeHead(200, { "content-type": "application/json" });
          res.end(JSON.stringify({ id: "msg_mock", type: "message", role: "assistant", model: body.model, content: [], stop_reason: "refusal",
            stop_details: { type: "refusal", category: null, explanation: null }, usage: { input_tokens: 50, output_tokens: 5 } }));
        }
        return;
      }
      if (body.stream) mockStream(res);
      else setTimeout(() => mockJson(res, body), 400 + Math.floor(Math.random() * 1200));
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
