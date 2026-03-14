import { open } from "fs/promises";
import chalk from "chalk";

export function printColoredHeaders(headers: Record<string, string[]>) {
  for (const [key, values] of Object.entries(headers)) {
    for (const value of values) {
      process.stdout.write(chalk.bold(`${key}: `));
      console.log(chalk.cyan(value));
    }
  }
}

export function printColoredBody(body: Buffer) {
  try {
    const data = JSON.parse(body.toString());
    printColoredJSON(data, 0);
    console.log();
    return;
  } catch {
    // If JSON parsing fails, print raw body
    console.log(body.toString());
  }
}

export function printColoredJSON(data: unknown, indent: number) {
  const keyColor = chalk.greenBright;
  const valueColor = chalk.cyanBright;

  let indentStr = "";
  for (let i = 0; i < indent; i++) {
    indentStr += "  ";
  }

  if (Array.isArray(data)) {
    for (const item of data) {
      if (item && typeof item === "object" && !Array.isArray(item)) {
        printColoredJSON(item, indent);
        console.log();
      } else {
        process.stdout.write(indentStr);
        console.log(valueColor(String(item)));
      }
    }
    return;
  }

  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;

    for (const [key, value] of Object.entries(obj)) {
      process.stdout.write(indentStr);
      process.stdout.write(keyColor(`${key}: `));

      if (value && typeof value === "object" && !Array.isArray(value)) {
        console.log();
        printColoredJSON(value, indent + 1);
      } else if (Array.isArray(value)) {
        console.log();
        printColoredJSON(value, indent + 1);
      } else {
        console.log(valueColor(String(value)));
      }
    }
    return;
  }

  console.log(valueColor(String(data)));
}

export async function writeToFile(fileName: string, data: Buffer) {
  if (!fileName) {
    throw new Error("missing file name");
  }

  const file = await open(fileName, "w", 0o644);

  try {
    await file.writeFile(data);
    console.log(chalk.green("Saved to ->", fileName));
  } finally {
    await file.close();
  }
}
