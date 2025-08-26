export type Direction = "encode" | "decode"

export type ToolConfig = {
  id: string;
  title: string;
  description: string;
  hasDirection?: boolean;
  transform?: (input: string, dir: Direction, opts?: any) => Promise<string> | string;
}
