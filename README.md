# BFHL REST API

A Node.js/Express REST API for algebraic operations and AI integration.

## Features

- ✅ **POST /bfhl** - Process various mathematical operations (fibonacci, prime, lcm, hcf) and AI queries
- ✅ **GET /health** - Health check endpoint
- ✅ **Strict response structure** - All responses follow the required format
- ✅ **Input validation** - Robust validation for all inputs
- ✅ **Error handling** - Graceful error handling with appropriate HTTP status codes
- ✅ **AI Integration** - Google Gemini API integration for AI queries
- ✅ **CORS enabled** - Cross-origin requests supported

## Tech Stack

- Node.js 18+
- Express.js
- Axios (HTTP client)
- dotenv (Environment variables)

## Installation

1. Clone the repository

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file by copying `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your values:
   - `CHITKARA_EMAIL`: Your Chitkara University email
   - `GEMINI_API_KEY`: Get from [Google AI Studio](https://aistudio.google.com)

## Getting Google Gemini API Key

1. Visit https://aistudio.google.com
2. Click "Get API Key"
3. Create a new API key in your Google Cloud project
4. Copy the key to your `.env` file

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server runs on `http://localhost:3000` by default.

## API Endpoints

### POST /bfhl

Process mathematical operations or AI queries.

**Exactly one of these keys must be in the request:**

#### 1. Fibonacci
Request:
```json
{
  "fibonacci": 7
}
```
Response:
```json
{
  "is_success": true,
  "official_email": "aditya0097.be23@chitkara.edu.in",
  "data": {
    "fibonacci": [0, 1, 1, 2, 3, 5, 8]
  }
}
```

#### 2. Prime Numbers
Request:
```json
{
  "prime": [2, 4, 7, 9, 11]
}
```
Response:
```json
{
  "is_success": true,
  "official_email": "aditya0097.be23@chitkara.edu.in",
  "data": {
    "prime": [2, 7, 11]
  }
}
```

#### 3. LCM (Least Common Multiple)
Request:
```json
{
  "lcm": [12, 18, 24]
}
```
Response:
```json
{
  "is_success": true,
  "official_email": "aditya0097.be23@chitkara.edu.in",
  "data": {
    "lcm": 72
  }
}
```

#### 4. HCF (Highest Common Factor)
Request:
```json
{
  "hcf": [24, 36, 60]
}
```
Response:
```json
{
  "is_success": true,
  "official_email": "aditya0097.be23@chitkara.edu.in",
  "data": {
    "hcf": 12
  }
}
```

#### 5. AI Query
Request:
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```
Response:
```json
{
  "is_success": true,
  "official_email": "aditya0097.be23@chitkara.edu.in",
  "data": {
    "AI": "Mumbai"
  }
}
```

### GET /health

Health check endpoint.

Response:
```json
{
  "is_success": true,
  "official_email": "aditya0097.be23@chitkara.edu.in"
}
```

## Error Handling

Errors return appropriate HTTP status codes:

- **400 Bad Request** - Invalid input or wrong operation key
- **500 Internal Server Error** - Server error

Error Response:
```json
{
  "is_success": false,
  "official_email": "aditya0097.be23@chitkara.edu.in",
  "error": "Error message describing what went wrong"
}
```

## Input Validation

- **fibonacci**: Must be a non-negative integer
- **prime**: Must be an array of integers
- **lcm**: Must be a non-empty array of non-zero integers
- **hcf**: Must be a non-empty array of non-zero integers
- **AI**: Must be a non-empty string

## Deployment

### Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Railway

1. Push code to GitHub
2. Connect repository to Railway
3. Add environment variables
4. Deploy

### Render

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Add environment variables
5. Deploy

## Security Features

- ✅ Input validation to prevent injection attacks
- ✅ Error handling prevents stack trace leaks
- ✅ CORS protection
- ✅ Request size limit (10MB)
- ✅ Timeout protection for external API calls

## Testing

You can test the API using:

**cURL:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

**Postman:**
- Import the API into Postman
- Test each endpoint with provided examples

**Thunder Client (VS Code):**
- Create requests using the examples above

## License

MIT

## Notes

- All responses include `official_email` field with Chitkara email
- API enforces exactly ONE operation key per request
- AI responses are single-word answers only
- External API calls have 10-second timeout
