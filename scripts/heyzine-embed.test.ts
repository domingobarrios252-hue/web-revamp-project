import { expect, test } from "bun:test";
import { parseHeyzineEmbed } from "../src/lib/heyzineEmbed";
test("acepta iframe de heyzine.com", () => {
  expect(parseHeyzineEmbed('<iframe allowfullscreen src="https://heyzine.com/flip-book/abc123.html" style="border:0"></iframe>')).toBe("https://heyzine.com/flip-book/abc123.html");
});
test("acepta subdominio heyzine", () => {
  expect(parseHeyzineEmbed("https://rollerzone.heyzine.com/flip-book/x.html")).toBe("https://rollerzone.heyzine.com/flip-book/x.html");
});
test("rechaza otros dominios y http", () => {
  expect(parseHeyzineEmbed('<iframe src="https://evil.com/heyzine.com"></iframe>')).toBeNull();
  expect(parseHeyzineEmbed("https://heyzine.com.evil.com/x")).toBeNull();
  expect(parseHeyzineEmbed("http://heyzine.com/x")).toBeNull();
  expect(parseHeyzineEmbed("javascript:alert(1)")).toBeNull();
});
