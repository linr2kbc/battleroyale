import fs from "node:fs/promises";

const apiKey = process.env.MOZAMBIQUE_API_KEY;
if (!apiKey) {
  console.error("Missing MOZAMBIQUE_API_KEY");
  process.exit(1);
}

const newsUrl = `https://api.mozambiquehe.re/news?lang=en-us&auth=${encodeURIComponent(apiKey)}`;
const res = await fetch(newsUrl);
if (!res.ok) {
  throw new Error(`API request failed with status ${res.status}`);
}

const rawNews = await res.json();
const payload = {
  updatedAt: new Date().toISOString(),
  news: Array.isArray(rawNews) ? rawNews.slice(0, 10) : rawNews
};

await fs.mkdir("data", { recursive: true });
await fs.writeFile("data/apex-intel.json", JSON.stringify(payload, null, 2) + "\n");
console.log("Updated data/apex-intel.json");
