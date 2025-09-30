export interface HandlerResponse {
  statusCode: number;
  body: string;
  headers?: Record<string, string>;
}

export type RequestHandler = (event: any) => Promise<HandlerResponse>;
