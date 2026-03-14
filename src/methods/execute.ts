import { Input } from "../types/index.js";
import { utilities } from "../utils/index.js";

export async function execute(input: Input): Promise<Response> {
  const body = input.body ? input.body : "";

  const reqBody = utilities.parseBody(body);

  const headers = utilities.parseHeaders(input.header);

  const requestHeaders: Record<string, string> = {};

  for (const [key, value] of Object.entries(headers)) {
    requestHeaders[key] = value;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  const fetchOptions: RequestInit = {
    method: input.httpMethod,
    headers: requestHeaders,
    signal: controller.signal
  };

  if (!["GET", "HEAD"].includes(input.httpMethod) && reqBody.length > 0) {
    fetchOptions.body = new Uint8Array(reqBody);
  }

  try {
    const resp = await fetch(input.url, fetchOptions);

    return resp;
  } catch (err) {
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
