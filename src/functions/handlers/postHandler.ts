import { APIGatewayProxyEvent } from 'aws-lambda';
import { HandlerResponse, RequestHandler } from './types';

export const handlePost: RequestHandler = async (event: APIGatewayProxyEvent): Promise<HandlerResponse> => {
  let body = {};
  if (event.body) {
    try {
      body = JSON.parse(event.body);
    } catch (e) {
      return {
        statusCode: 400,
        body: JSON.stringify({ 
          error: 'Bad Request',
          message: 'Invalid JSON in request body'
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      };
    }
  }

  return {
    statusCode: 200,
    body: JSON.stringify({ 
      message: 'Received POST request!',
      timestamp: new Date().toISOString(),
      data: body
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  };
};
