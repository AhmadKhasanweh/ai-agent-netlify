import { APIGatewayProxyEvent } from 'aws-lambda';
import { HandlerResponse, RequestHandler } from './types';

export const handleGet: RequestHandler = async (event: APIGatewayProxyEvent): Promise<HandlerResponse> => {
  return {
    statusCode: 200,
    body: JSON.stringify({ 
      message: 'Hello from Netlify Function!',
      timestamp: new Date().toISOString(),
      method: 'GET',
      query: event.queryStringParameters || {}
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  };
};
