const express = require('express');
const { handler } = require('./functions/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.all('/api', async (req, res) => {
  try {
    const event = {
      httpMethod: req.method,
      path: req.path,
      queryStringParameters: req.query,
      body: JSON.stringify(req.body),
      headers: req.headers
    };

    const result = await handler(event);
    
    if (result.headers) {
      Object.entries(result.headers).forEach(([key, value]) => {
        res.setHeader(key, value);
      });
    }
    
    res.status(result.statusCode).send(JSON.parse(result.body));
  } catch (error) {
    console.error('Error in handler:', error);
    res.status(500).json({ 
      error: 'Internal Server Error',
      message: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Test the function at http://localhost:${PORT}/api`);
});
