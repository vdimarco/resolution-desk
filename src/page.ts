// Builds docs/memo.html, the static report page, from MEMO.md. No dependencies: a small Markdown
// subset (headings, paragraphs, lists, tables, inline code, bold, links) is enough for the memo.
// usage: bun run src/page.ts [MEMO.md] [docs/memo.html]
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname } from "path";

const [src = "MEMO.md", out = "docs/memo.html"] = process.argv.slice(2);

export function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function inline(s: string): string {
  const parts = s.split(/(`[^`]+`)/g);
  return parts
    .map((p) => {
      if (p.startsWith("`") && p.endsWith("`") && p.length > 1) return `<code>${esc(p.slice(1, -1))}</code>`;
      return esc(p)
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
    })
    .join("");
}

export function render(md: string): { title: string; body: string } {
  const lines = md.replace(/\r/g, "").split("\n");
  let title = "";
  const html: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const h = line.match(/^(#{1,3}) (.*)$/);
    if (h) {
      if (h[1] === "#" && !title) { title = h[2]; i++; continue; }
      html.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`);
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...rest] = rows;
      html.push(
        `<div class="tbl"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>` +
          rest.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("") +
          `</tbody></table></div>`,
      );
      continue;
    }
    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) { items.push(lines[i].slice(2)); i++; }
      html.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`);
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |\||- )/.test(lines[i])) { para.push(lines[i]); i++; }
    html.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return { title, body: html.join("\n") };
}

/** The three settlement medians as a horizontal chart, read from the memo's first table. */
export function chart(md: string): string {
  const rows = md.split("\n").filter((l) => /^\| (Close to|Resolving to)/.test(l));
  const data = rows.map((r) => {
    const c = r.split("|").map((x) => x.trim());
    return { step: c[1], median: parseFloat(c[3]), longest: parseFloat(c[5]) };
  });
  if (data.length === 0 || data.some((d) => !Number.isFinite(d.median) || !Number.isFinite(d.longest))) return "";
  const max = Math.max(...data.map((d) => d.longest));
  return `<figure class="chart" aria-label="Median and longest settlement time per step, in minutes">
${data
  .map(
    (d) => `  <div class="row"><span class="lab">${esc(d.step)}</span><span class="bar"><span class="long" style="width:${((d.longest / max) * 100).toFixed(1)}%"></span><span class="med" style="width:${((d.median / max) * 100).toFixed(1)}%"></span></span><span class="val">${d.median} min <em>median</em> · ${d.longest} min <em>longest</em></span></div>`,
  )
  .join("\n")}
  <figcaption>Dark bar: median. Light bar: longest seen. Jupiter Forecast, 3 to 4 Dec 2026, 5-minute polling.</figcaption>
</figure>`;
}

if (import.meta.main) {
  const md = readFileSync(src, "utf8");
  const { title, body } = render(md);
  const figure = chart(md);
  const withChart = figure ? body.replace(/(<h2>1\.[\s\S]*?<\/h2>)/, `$1\n${figure}`) : body;
  const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="Findings from Resolution Desk, a read-only pre-trade risk check for Jupiter prediction markets on Solana: what decides a market, where it can end in a dispute, and how long settlement normally takes.">
<style>
  @font-face { font-family: "Body"; src: url("fonts/NotoSerif-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }
  @font-face { font-family: "Body"; src: url("fonts/NotoSerif-Italic.woff2") format("woff2"); font-style: italic; font-display: swap; }
  @font-face { font-family: "Body"; src: url("fonts/NotoSerif-Bold.woff2") format("woff2"); font-weight: 700; font-display: swap; }
  @font-face { font-family: "Duo"; src: url("fonts/iAWriterDuoS-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }
  @font-face { font-family: "Duo"; src: url("fonts/iAWriterDuoS-Bold.woff2") format("woff2"); font-weight: 700; font-display: swap; }
  :root { --ground:#F7F5F0; --ink:#1D2433; --muted:#5B6474; --rule:#D9D4C7; --mark:#3B4CCA; --mark-soft:#C9CEF2; }
  * { box-sizing: border-box; }
  body { margin:0; background: var(--ground); color: var(--ink); font: 18px/1.7 "Body", "Noto Serif", Georgia, serif; }
  main { max-width: 46rem; margin: 0 auto; padding: 4.5rem 1.4rem 5rem; }
  .kicker { font: 700 .95rem/1.3 "Duo", ui-monospace, monospace; color: var(--mark); margin: 0 0 1rem; }
  h1 { font: 700 clamp(2rem, 5vw, 2.9rem)/1.12 "Body", serif; margin: 0 0 1.4rem; letter-spacing: -.01em; }
  h2 { font: 700 1.45rem/1.3 "Body", serif; margin: 3.2rem 0 .9rem; padding-top: 1.6rem; border-top: 1px solid var(--rule); }
  p, ul { margin: 0 0 1.1rem; }
  li { margin: .35rem 0; }
  a { color: var(--mark); }
  code { font: .8em/1 "Duo", ui-monospace, monospace; background: #ECE8DD; padding: .12em .35em; border-radius: 3px; overflow-wrap: anywhere; }
  .tbl { overflow-x: auto; margin: 1.2rem 0 1.4rem; }
  table { border-collapse: collapse; width: 100%; font: .9rem/1.45 "Duo", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
  th { text-align: left; font-weight: 700; border-bottom: 2px solid var(--ink); padding: .5rem .8rem .5rem 0; }
  td { border-bottom: 1px solid var(--rule); padding: .55rem .8rem .55rem 0; }
  .chart { margin: 1.4rem 0 1.8rem; }
  .row { display: grid; grid-template-columns: 11rem 1fr; gap: .2rem 1rem; align-items: center; margin: .7rem 0; }
  .lab { font: 700 .9rem/1.3 "Duo", monospace; }
  .bar { position: relative; height: 1.1rem; }
  .bar span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; }
  .long { background: var(--mark-soft); }
  .med { background: var(--mark); }
  .val { grid-column: 2; font: .82rem/1.3 "Duo", monospace; color: var(--muted); }
  .val em { font-style: normal; }
  figcaption { font-size: .85rem; color: var(--muted); margin-top: .6rem; }
  footer { margin-top: 3.5rem; padding-top: 1.2rem; border-top: 1px solid var(--rule); color: var(--muted); font-size: .9rem; }
  :focus-visible { outline: 3px solid var(--mark); outline-offset: 2px; }
  @media (max-width: 560px) { body { font-size: 17px; } .row { grid-template-columns: 1fr; } .val { grid-column: 1; } }
</style>
</head>
<body>
<main>
<p class="kicker"><a href="index.html">Resolution Desk</a> · settlement findings</p>
<h1>${inline(title)}</h1>
${withChart}
<footer>Generated from <code>MEMO.md</code> by <code>src/page.ts</code>. Every number traces to a generated report in <code>runs/</code> and from there to the exact API or RPC request in its call ledger.</footer>
</main>
</body>
</html>
`;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page);
  console.log(`page: ${out}`);
}
