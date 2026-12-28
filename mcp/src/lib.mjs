// Blood docs search library (unofficial) — by The Drunk Kraken. MIT License.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, "..", "data");

function readJson(name) { return JSON.parse(readFileSync(join(dataDir, name), "utf8")); }
function readText(name) { return readFileSync(join(dataDir, name), "utf8"); }

function splitMarkdown(text, kind, prefix) {
  const lines = text.split("\n");
  const docs = [];
  let cur = null;
  for (const line of lines) {
    const m = /^(#{2,3})\s+(.*)$/.exec(line);
    if (m) {
      if (cur) docs.push(cur);
      cur = { id: prefix + String(docs.length + 1).padStart(2, "0"), kind, title: m[2].trim(), body: "" };
    } else if (cur) {
      cur.body += line + "\n";
    }
  }
  if (cur) docs.push(cur);
  return docs.map(d => ({ ...d, body: d.body.trim() }));
}

export function loadDocs() {
  const recipes = readJson("recipes.json");
  const notes = readJson("notes.json");
  const docs = [];
  for (const r of recipes) {
    const tests = (r.tests || []).join("\n\n");
    docs.push({
      id: r.id,
      kind: "recipe",
      title: r.title,
      body: (notes[r.id] || "") + "\n\n```blood\n" + r.code + "\n```" + (tests ? "\n\nChecked by:\n```blood\n" + tests + "\n```" : ""),
      source: r.file,
    });
  }
  for (const d of splitMarkdown(readText("REFERENCE.md"), "reference", "REF")) docs.push({ ...d, source: "REFERENCE.md" });
  try {
    for (const d of splitMarkdown(readText("MISTAKES.md"), "mistakes", "MIS")) docs.push({ ...d, source: "MISTAKES.md" });
  } catch { /* optional file */ }
  return docs;
}

const STOP = new Set(["the", "a", "an", "in", "of", "to", "and", "or", "for", "how", "do", "i", "is", "with", "blood"]);

export function tokenize(q) {
  return String(q || "").toLowerCase().split(/[^a-z0-9_.]+/).filter(t => t.length > 1 && !STOP.has(t));
}

export function search(docs, query, { limit = 5, kind = null } = {}) {
  const terms = tokenize(query);
  const phrase = String(query || "").toLowerCase().trim();
  const scored = [];
  for (const d of docs) {
    if (kind && d.kind !== kind) continue;
    const title = d.title.toLowerCase();
    const body = d.body.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (title.includes(t)) score += 5;
      const count = body.split(t).length - 1;
      score += Math.min(count, 5);
    }
    if (phrase.length > 3 && (title.includes(phrase) || body.includes(phrase))) score += 6;
    if (score > 0) scored.push({ d, score });
  }
  scored.sort((a, b) => b.score - a.score || a.d.id.localeCompare(b.d.id));
  return scored.slice(0, Math.max(1, Math.min(limit, 20))).map(({ d, score }) => ({
    id: d.id, kind: d.kind, title: d.title, score, source: d.source,
    snippet: d.body.replace(/\s+/g, " ").slice(0, 220),
  }));
}

export function getDoc(docs, id) {
  const key = String(id || "").trim().toUpperCase();
  return docs.find(d => d.id.toUpperCase() === key) || null;
}

export const TOOLS = [
  {
    name: "search_blood_docs",
    description: "Search free tested Blood v0.0.25 examples and the free Blood rules for coding agents. Returns ranked matches with ids. Unofficial.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What you want to do, e.g. 'parse csv', 'read file', 'map lookup'" },
        limit: { type: "integer", minimum: 1, maximum: 20, default: 5 },
        kind: { type: "string", enum: ["recipe", "reference", "mistakes"], description: "Optional filter" },
      },
      required: ["query"],
    },
  },
  {
    name: "get_blood_doc",
    description: "Get the full text of one document by id (e.g. E21, REF01), including tested Blood code.",
    inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
  },
  {
    name: "list_blood_recipes",
    description: "List all free tested Blood examples (id and title).",
    inputSchema: { type: "object", properties: {} },
  },
];

export function callTool(docs, name, args = {}) {
  if (name === "search_blood_docs") {
    if (!args.query || typeof args.query !== "string") throw new Error("query (string) is required");
    const results = search(docs, args.query, { limit: args.limit ?? 5, kind: args.kind ?? null });
    return { query: args.query, count: results.length, results, notice: NOTICE };
  }
  if (name === "get_blood_doc") {
    const d = getDoc(docs, args.id);
    if (!d) throw new Error("No document with id " + args.id);
    return { ...d, notice: NOTICE };
  }
  if (name === "list_blood_recipes") {
    const list = docs.filter(d => d.kind === "recipe").map(d => ({ id: d.id, title: d.title }));
    return { count: list.length, recipes: list, notice: NOTICE };
  }
  throw new Error("Unknown tool: " + name);
}

export const NOTICE = "Unofficial Blood reference by The Drunk Kraken, targeting Blood v0.0.25. Not affiliated with or endorsed by Anomaly or the Blood team. Blood is pre-alpha; trust the compiler and the official 'blood guide' if versions differ.";
