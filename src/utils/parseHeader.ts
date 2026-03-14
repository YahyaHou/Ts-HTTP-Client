import chalk from "chalk";

export function parseHeaders(headers: string[] = []): Record<string, string> {
  const headerMap: Record<string, string> = {};

  for (let h of headers) {
    h = h.trim();

    if (h === "") {
      continue;
    }

    // Support JSON format headers
    if (h.startsWith("{") && h.endsWith("}")) {
      try {
        const parsed: Record<string, string> = JSON.parse(h);

        for (const [k, v] of Object.entries(parsed)) {
          headerMap[k] = v;
        }

        continue;
      } catch {}
    }

    const parts = h.split(":", 2);

    if (parts.length !== 2) {
      throw new Error(
        chalk.red(`Invalid header format: ${h}. Expected 'Key: Value'`)
      );
    }

    const key = parts[0].trim();
    const value = parts[1].trim();

    headerMap[key] = value;
  }

  return headerMap;
}
