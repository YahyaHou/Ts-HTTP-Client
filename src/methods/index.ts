import chalk from "chalk";
import { AVAILABLE_HTTP_METHODS } from "../constants/index.js";
import { Input } from "../types/index.js";
import { execute } from "./execute.js";

export async function runHttpMethod(input: Input): Promise<Response> {
  const method = input.httpMethod.toUpperCase();

  if (!AVAILABLE_HTTP_METHODS.includes(method)) {
    throw new Error(chalk.red(`Unknown HTTP method: ${input.httpMethod}`));
  }

  return execute(input);
}
