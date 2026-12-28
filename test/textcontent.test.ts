import { parse, textContent } from "../src/index.ts";
import { describe, it, expect } from "vite-plus/test";

describe("textContent", () => {
	it("extracts text from simple element", () => {
		const doc = parse("<p>Hello world</p>");
		expect(textContent(doc)).toBe("Hello world");
	});

	it("extracts text from nested elements", () => {
		const doc = parse("<div><h1>Title</h1><p>Paragraph with <span>nested</span> text</p></div>");
		expect(textContent(doc)).toBe("TitleParagraph with nested text");
	});

	it("handles br elements as newlines", () => {
		const doc = parse("<div>Before<br>After</div>");
		expect(textContent(doc)).toBe("Before\nAfter");
	});

	it("handles multiple br elements", () => {
		const doc = parse("<div>Line 1<br><br>Line 3</div>");
		expect(textContent(doc)).toBe("Line 1\n\nLine 3");
	});

	it("returns empty string for elements with no text", () => {
		const doc = parse(`<div><img src="test.jpg"><input type="text"></div>`);
		expect(textContent(doc)).toBe("");
	});

	it("handles mixed content", () => {
		const doc = parse("<div>Text<span>More text</span><br>After break<!-- comment --></div>");
		expect(textContent(doc)).toBe("TextMore text\nAfter break");
	});

	it("works with plain text nodes", () => {
		const doc = parse("Just plain text");
		expect(textContent(doc)).toBe("Just plain text");
	});

	it("handles empty document", () => {
		const doc = parse("");
		expect(textContent(doc)).toBe("");
	});

	it("ignores comments", () => {
		const doc = parse("<p>Before<!-- this is a comment -->After</p>");
		expect(textContent(doc)).toBe("BeforeAfter");
	});

	it("works with deeply nested structure", () => {
		const doc = parse(`
			<article>
				<header>
					<h1>Article Title</h1>
					<time>2023-01-01</time>
				</header>
				<section>
					<p>First paragraph with <em>emphasis</em> and <strong>strong</strong> text.</p>
					<p>Second paragraph<br>with line break.</p>
				</section>
			</article>
		`);
		const result = textContent(doc);
		expect(result).toBe(
			"\n\t\t\t\n\t\t\t\t\n\t\t\t\t\tArticle Title\n\t\t\t\t\t2023-01-01\n\t\t\t\t\n\t\t\t\t\n\t\t\t\t\tFirst paragraph with emphasis and strong text.\n\t\t\t\t\tSecond paragraph\nwith line break.\n\t\t\t\t\n\t\t\t\n\t\t",
		);
	});
});
