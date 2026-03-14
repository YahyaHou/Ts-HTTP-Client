export interface Input {
  httpMethod: string;
  url: string;
  body?: string | undefined;
  header?: string[];
  output?: string;
}
