/**
 * Parses NDJSON (Newline Delimited JSON) into an array of objects
 * Each line is expected to be a valid JSON object
 */
export default function parseNDJSON(ndjsonString: string): any[] {
  const trimmed = ndjsonString.trim();

  if (!trimmed) {
    return [];
  }

  // Split by newlines and filter empty lines
  const lines = trimmed.split('\n').filter(line => line.trim() !== '');

  // Parse each line as JSON
  const objects = lines.map(line => JSON.parse(line));

  return objects;
}
