const express = require('express');
const { handler } = require('./functions/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Route to test the Netlify function
app.all('/.netlify/functions/api', async (req, res) => {
  try {
    const event = {
      httpMethod: req.method,
      path: req.path,
      queryStringParameters: req.query,
      body: JSON.stringify(req.body),
      headers: req.headers
    };

    const result = await handler(event);
    
    // Set headers
    if (result.headers) {
      Object.entries(result.headers).forEach(([key, value]) => {
        res.setHeader(key, value);
      });
    }
    
    // Send response
    res.status(result.statusCode).send(JSON.parse(result.body));
  } catch (error) {
    console.error('Error in handler:', error);
    res.status(500).json({ 
      error: 'Internal Server Error',
      message: error.message 
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Test the function at http://localhost:${PORT}/.netlify/functions/api`);
});
