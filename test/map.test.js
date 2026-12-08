import { test } from "node:test";
import assert from "node:assert/strict";
import { clampZoom, MAP_MAX_ZOOM } from "../src/map.js";
test("zoom is clamped to the max", () => assert.equal(clampZoom(99), MAP_MAX_ZOOM));
test("zoom is never negative", () => assert.equal(clampZoom(-3), 0));
