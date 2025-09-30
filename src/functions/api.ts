import {
  handleGet, 
  handlePost, 
  handleMethodNotAllowed,
  RequestHandler
} from './handlers';
import { HandlerResponse } from "@netlify/functions";

const METHOD_HANDLERS: Record<string, RequestHandler> = {
  'GET': handleGet,
  'POST': handlePost
};

exports.handler = async function(
  event: any
): Promise<HandlerResponse> {
  try {
    console.log('Received request:', {
      httpMethod: event.httpMethod,
      path: event.path,
      queryStringParameters: event.queryStringParameters,
      body: event.body ? JSON.parse(event.body) : {}
    });

    const handler = METHOD_HANDLERS[event.httpMethod] || handleMethodNotAllowed;
    return await handler(event);
    
  } catch (error: any) {
    console.error('Error processing request:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal Server Error',
        message: error?.message || 'An unknown error occurred'
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    };
  }
};