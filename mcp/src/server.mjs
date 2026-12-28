#!/usr/bin/env node
// Blood docs MCP server over stdio (unofficial) — by The Drunk Kraken. MIT License.
// No dependencies. Speaks JSON-RPC 2.0, one message per line.
import { createInterface } from "node:readline";
import { loadDocs, callTool, TOOLS } from "./lib.mjs";

const docs = loadDocs();
const SERVER_INFO = { name: "blood-docs-mcp", version: "0.1.0" };

function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }

function handle(msg) {
  const { id, method, params } = msg;
  const reply = (result) => { if (id !== undefined) send({ jsonrpc: "2.0", id, result }); };
  const fail = (code, message) => { if (id !== undefined) send({ jsonrpc: "2.0", id, error: { code, message } }); };
  switch (method) {
    case "initialize":
      return reply({
        protocolVersion: params?.protocolVersion || "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
        instructions: "Unofficial Blood v0.0.25 docs search by The Drunk Kraken. Use search_blood_docs, then get_blood_doc for full tested code.",
      });
    case "notifications/initialized":
    case "notifications/cancelled":
      return;
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: TOOLS });
    case "tools/call": {
      try {
        const out = callTool(docs, params?.name, params?.arguments || {});
        return reply({ content: [{ type: "text", text: JSON.stringify(out, null, 2) }], structuredContent: out });
      } catch (e) {
        return reply({ content: [{ type: "text", text: String(e.message || e) }], isError: true });
      }
    }
    default:
      return fail(-32601, "Method not found: " + method);
  }
}

const rl = createInterface({ input: process.stdin });
rl.on("line", (line) => {
  const t = line.trim();
  if (!t) return;
  let msg;
  try { msg = JSON.parse(t); } catch { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  if (Array.isArray(msg)) msg.forEach(handle); else handle(msg);
});
