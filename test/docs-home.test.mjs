import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const page = await readFile(new URL("src/pages/index.astro", root), "utf8");
const catalog = await readFile(new URL("src/data/skills.ts", root), "utf8");
const styles = await readFile(new URL("src/styles/global.css", root), "utf8");
const favicon = await readFile(new URL("public/favicon.svg", root), "utf8");

test("the docs home includes the documented public setup and real agent examples", () => {
  assert.match(catalog, /npx skills add alkiory\/custom-design-lab/);
  assert.match(catalog, /Review the onboarding screen and prioritize the biggest usability issues\. Do not edit files\./);
  assert.match(catalog, /Adjust the card spacing on the settings page only; preserve the existing visual style\./);
  assert.match(catalog, /Compare these component tokens with the interface and identify inconsistencies\./);
  assert.match(page, /usageExamples/);
});

test("the docs home distinguishes the public skill from local-only entries and links Alkiory", () => {
  assert.match(catalog, /surface: "public"/);
  assert.match(catalog, /surface: "local"/);
  assert.match(page, /https:\/\/alkiory\.com/);
  assert.match(page, /LOCAL ONLY/);
});

test("the public guide preserves the skill's explicit authorization boundary", () => {
  assert.match(page, /explicit user request or approval/);
});

test("the docs home uses a dark developer-focused palette", () => {
  assert.match(styles, /color-scheme:\s*dark/);
  assert.match(styles, /--page:\s*oklch\(0\.17/);
  assert.match(styles, /--accent:\s*oklch\(0\.79/);
  assert.match(styles, /--code:\s*oklch\(0\.11/);
});

test("purple accents match the favicon and catalog supports future entries", () => {
  assert.match(styles, /--accent:\s*oklch\(0\.79 0\.16 295\)/);
  assert.match(favicon, /#a78bfa/i);
  assert.match(page, /<img[^>]+src="\/favicon\.svg"[^>]+alt=""/);
  assert.match(page, /localSkills\.map/);
});

test("the docs typography stays readable at small sizes", () => {
  const remSizes = [...styles.matchAll(/font-size:\s*([0-9.]+)rem/g)].map(([, size]) => Number(size));
  assert.ok(remSizes.every((size) => size >= 0.8125), `font size below 13px found: ${remSizes.filter((size) => size < 0.8125).join(", ")}rem`);
  assert.match(styles, /body\s*\{[^}]*font-size:\s*1rem/s);
});
