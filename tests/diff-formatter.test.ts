import { describe, expect, it } from "vitest";
import { formatDiff } from "@harris/codebase";

describe("formatDiff", () => {
  it("omits unchanged files", () => {
    expect(formatDiff("same\n", "same\n", "file")).toBe("");
  });

  it("includes three context lines and combines nearby edits", () => {
    const before = "0\n1\n2\n3\nold\n5\nold\n7\n8\n9\n10\n";
    expect(formatDiff(before, before.replaceAll("old", "new"), "src/demo.ts")).toBe(
      "--- a/src/demo.ts\n+++ b/src/demo.ts\n@@ -2,9 +2,9 @@\n 1\n 2\n 3\n-old\n+new\n 5\n-old\n+new\n 7\n 8\n 9\n",
    );
  });

  it("splits distant changes and adjusts the second hunk for an insertion", () => {
    const middle = "1\n2\n3\n4\n5\n6\n7\n";
    const diff = formatDiff(`${middle}old\n`, `new\n${middle}end\n`, "notes");
    expect(diff).toBe(
      "--- a/notes\n+++ b/notes\n@@ -1,3 +1,4 @@\n+new\n 1\n 2\n 3\n@@ -5,4 +6,4 @@\n 5\n 6\n 7\n-old\n+end\n",
    );
  });

  it("marks a missing final newline and handles empty inputs", () => {
    expect(formatDiff("", "line", "note")).toBe(
      "--- a/note\n+++ b/note\n@@ -0,0 +1,1 @@\n+line\n\\ No newline at end of file\n",
    );
    expect(formatDiff("line\n", "", "note")).toBe(
      "--- a/note\n+++ b/note\n@@ -1,1 +0,0 @@\n-line\n",
    );
  });
});
