import chalk from "chalk";

export function parseBody(bodyStr: string): Buffer {
  bodyStr = bodyStr.trim();

  if (bodyStr.length === 0) {
    return Buffer.from([]);
  }
  try {
    JSON.parse(bodyStr);
    return Buffer.from(bodyStr);
  } catch {}
  // Fallback to simplified format: "{key:value,key2:value2}"
  if (bodyStr.startsWith("{") && bodyStr.endsWith("}")) {
    const content = bodyStr.slice(1, -1);

    const keyValuePairs = content.split(",");

    const data: Record<string, unknown> = {};

    for (const kvPair of keyValuePairs) {
      const parts = kvPair.split(":", 2);
      if (parts.length !== 2) {
        throw new Error(chalk.red("Invalid body format"));
      }

      let key = parts[0].trim();
      let value = parts[1].trim();

      key = key.replace(/^["']|["']$/g, "");
      value = value.replace(/^["']|["']$/g, "");

      data[key] = value;
    }

    const json = JSON.stringify(data);
    return Buffer.from(json);
  }

  return Buffer.from(bodyStr);
}
