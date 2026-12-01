import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const lock = readFileSync(new URL("../src-tauri/Cargo.lock", import.meta.url), "utf8");
const packages = [...lock.matchAll(/\[\[package\]\]\s+name = "([^"]+)"\s+version = "([^"]+)"/g)];

for (const [name, minimum] of [["zip", [9, 0, 5]], ["glib", [0, 20, 0]]]) {
  test(`every locked ${name} release is at or above ${minimum.join(".")}`, () => {
    const versions = packages.filter(([, crate]) => crate === name).map(([, , version]) => version);
    assert.ok(versions.length > 0);
    for (const version of versions) {
      assert.match(version, /^\d+\.\d+\.\d+$/);
      const parts = version.split(".").map(Number);
      const difference = parts.findIndex((part, index) => part !== minimum[index]);
      assert.ok(difference === -1 || parts[difference] > minimum[difference], `${name} ${version}`);
    }
  });
}
