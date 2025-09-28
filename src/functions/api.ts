// Simple Netlify Function handler
exports.handler = async function(event: any) {
  try {
    // Parse the request body if it exists
    let body = {};
    if (event.body) {
      try {
        body = JSON.parse(event.body);
      } catch (e) {
        console.warn('Could not parse request body as JSON');
      }
    }
    
    // Log the incoming request
    console.log('Received request:', {
      httpMethod: event.httpMethod,
      path: event.path,
      queryStringParameters: event.queryStringParameters,
      body: body
    });

    // Handle different HTTP methods
    switch (event.httpMethod) {
      case 'GET':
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
      
      case 'POST':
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
      
      default:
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
    }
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