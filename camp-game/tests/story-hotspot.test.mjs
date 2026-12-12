import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../web/styles/world.css", import.meta.url), "utf8");
const encounter = readFileSync(new URL("../frontend/scenes/story-encounters.ts", import.meta.url), "utf8");

function rule(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(escaped + "\\s*\\{([^}]*)\\}"));
  assert.ok(match, "missing CSS rule: " + selector);
  return match[1];
}

test("剧情入口以环境微光呈现，同时保留可发现性与可达性", () => {
  const marker = rule(".story-marker");
  assert.match(marker, /min-width:\s*48px/);
  assert.match(marker, /min-height:\s*48px/);
  assert.match(marker, /background:\s*transparent/);
  assert.match(marker, /box-shadow:\s*none/);
  assert.match(rule(".story-marker::before"), /radial-gradient/);
  assert.match(rule(".story-marker::after"), /content:\s*attr\(data-title\)/);
  assert.match(css, /\.story-marker:is\(:hover,\s*:focus-visible\)::after/);
  assert.match(css, /\.story-marker:focus-visible\s*\{\s*outline:\s*2px/);
  assert.match(encounter, /marker\.dataset\.title = story\.title;/);
  assert.match(encounter, /marker\.setAttribute\('aria-label', story\.title\);/);
});

test("剧情微光与点击区域保持同心，不受隐藏标题占位影响", () => {
  const light = rule(".story-marker::before");
  assert.match(light, /position:\s*absolute/);
  assert.match(light, /inset:\s*0;/);
  assert.match(light, /margin:\s*auto/);
});
