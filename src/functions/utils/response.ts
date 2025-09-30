interface ResponseOptions {
  statusCode?: number;
  headers?: Record<string, string>;
}

export function createResponse(
  data: any,
  options: ResponseOptions = {}
) {
  return {
    statusCode: options.statusCode || 200,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: JSON.stringify(data)
  };
}

export function createErrorResponse(
  message: string,
  statusCode: number = 500,
  details?: any
) {
  return createResponse(
    {
      error: true,
      message,
      ...(details && { details })
    },
    { statusCode }
  );
}
