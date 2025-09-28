# AI Web Scraper with Netlify Functions

This project is a serverless web scraper built with TypeScript and deployed on Netlify Functions.

## Features

- Serverless API endpoints using Netlify Functions
- TypeScript support
- Environment variable management with dotenv
- Local development server with hot-reload

## Prerequisites

- Node.js 16.x or later
- npm or yarn
- Netlify CLI (optional, for local development)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env` file in the root directory and add your environment variables:
   ```
   # .env
   EXAMPLE_VARIABLE=your_value_here
   ```

3. **Local Development**
   ```bash
   # Start the development server
   npm run dev
   ```
   The API will be available at `http://localhost:8888/.netlify/functions/api`

## Available Scripts

- `npm run build` - Build the project
- `npm run dev` - Start the development server
- `npm run clean` - Clean build artifacts
- `npm start` - Alias for `npm run dev`

## Project Structure

```
├── src/
│   └── functions/         # Netlify Functions
│       └── api.ts         # Main API handler
├── .env                  # Environment variables
├── netlify.toml          # Netlify configuration
├── package.json          # Dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## Deploying to Netlify

1. Push your code to a Git repository
2. Connect the repository to Netlify
3. Set up your environment variables in the Netlify dashboard
4. Deploy!

## API Endpoints

### GET /api/
Returns a welcome message with the current timestamp.

**Example Response:**
```json
{
  "message": "Hello from Netlify Function!",
  "timestamp": "2025-09-28T16:11:18.000Z",
  "method": "GET",
  "query": {}
}
```

### POST /api/
Echoes back the request body with a timestamp.

**Example Request:**
```json
{
  "key": "value"
}
```

**Example Response:**
```json
{
  "message": "Received POST request!",
  "timestamp": "2025-09-28T16:11:18.000Z",
  "data": {
    "key": "value"
  }
}
```

## License

MIT
