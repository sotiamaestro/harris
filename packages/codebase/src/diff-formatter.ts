import { createTwoFilesPatch, FILE_HEADERS_ONLY } from "diff";

/** Format a single tracked change without touching the working tree. */
export function formatDiff(before: string, after: string, filepath: string): string {
  if (before === after) return "";

  return createTwoFilesPatch(`a/${filepath}`, `b/${filepath}`, before, after, undefined, undefined, {
    context: 3,
    headerOptions: FILE_HEADERS_ONLY,
  });
}
