import { APIGatewayProxyEvent } from 'aws-lambda';
import { HandlerResponse, RequestHandler } from './types';

export const handleMethodNotAllowed: RequestHandler = async (event: APIGatewayProxyEvent): Promise<HandlerResponse> => {
  return {
    statusCode: 405,
    body: JSON.stringify({ 
      error: 'Method Not Allowed',
      message: `Method ${event.httpMethod} not supported`
    }),
    headers: {
      'Content-Type': 'application/json',
      'Allow': 'GET, POST'
    },
  };
};
