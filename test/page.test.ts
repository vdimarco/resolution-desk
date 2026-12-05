import { expect, test } from "bun:test";
import { render, chart, inline } from "../src/page";

test("inline escapes HTML and keeps code literal", () => {
  expect(inline("a <b> `x<y>` **bold**")).toBe("a &lt;b&gt; <code>x&lt;y&gt;</code> <strong>bold</strong>");
});

test("render takes the first h1 as title and builds tables and lists", () => {
  const md = "# Title\n\nPara one\nwraps.\n\n## Two\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n- item\n";
  const { title, body } = render(md);
  expect(title).toBe("Title");
  expect(body).toContain("<p>Para one wraps.</p>");
  expect(body).toContain("<h2>Two</h2>");
  expect(body).toContain("<td>1</td><td>2</td>");
  expect(body).toContain("<li>item</li>");
});

test("chart reads medians and longest from the memo table", () => {
  const md = "| Close to resolving | 300 | 3.3 min | 1 s | 7.7 min |\n| Resolving to settled | 318 | 10.8 min | 5.2 min | 16.6 min |";
  const html = chart(md);
  expect(html).toContain("3.3 min <em>median</em>");
  expect(html).toContain('style="width:100.0%"');
});

test("chart is empty when the table is missing", () => {
  expect(chart("no table here")).toBe("");
});
