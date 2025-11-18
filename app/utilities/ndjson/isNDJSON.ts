/**
 * Checks if the provided string is valid NDJSON (Newline Delimited JSON)
 * NDJSON consists of multiple lines where each line is a valid JSON object
 */
export default function isNDJSON(possibleNDJSON: string): boolean {
  try {
    // Trim the input
    const trimmed = possibleNDJSON.trim();

    // Empty string is not valid NDJSON
    if (!trimmed) {
      return false;
    }

    // Split by newlines
    const lines = trimmed.split('\n').filter(line => line.trim() !== '');

    // NDJSON must have at least 2 lines to be considered NDJSON
    // (otherwise it's just regular JSON)
    if (lines.length < 2) {
      return false;
    }

    // Each line must be valid JSON
    for (const line of lines) {
      try {
        JSON.parse(line);
      } catch {
        return false;
      }
    }

    return true;
  } catch {
    return false;
  }
}
