import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { Input } from "./types/index.js";
import { runHttpMethod } from "./methods/index.js";
import {
  printColoredBody,
  printColoredHeaders,
  writeToFile
} from "./helpers/index.js";

async function main() {
  const argv = await yargs(hideBin(process.argv))
    .option("method", {
      alias: "m",
      type: "string",
      demandOption: true
    })
    .option("url", {
      alias: "u",
      type: "string",
      demandOption: true
    })
    .option("body", {
      alias: "b",
      type: "string"
    })
    .option("header", {
      alias: "H",
      type: "array"
    })
    .option("output", {
      alias: "o",
      type: "string"
    })
    .parse();

  const input: Input = {
    httpMethod: argv.method,
    url: argv.url,
    body: argv.body,
    header: argv.header as string[] | undefined,
    output: argv.output
  };

  try {
    const httpResponse = await runHttpMethod(input);

    if (input.httpMethod === "head" || input.httpMethod === "HEAD") {
      // HEAD request → print headers only
      const headers: Record<string, string[]> = {};

      httpResponse.headers.forEach((value, key) => {
        headers[key] = [value];
      });

      printColoredHeaders(headers);
      return;
    }

    const bodyBuffer = Buffer.from(await httpResponse.arrayBuffer());

    printColoredBody(bodyBuffer);

    if (input.output) {
      await writeToFile(input.output, bodyBuffer);
    }
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

main();
