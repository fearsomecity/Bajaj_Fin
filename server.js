import express from 'express';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const CHITKARA_EMAIL = process.env.CHITKARA_EMAIL;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

app.use(express.json());

function generateFibonacci(n) {
  if (n < 0) return [];
  if (n === 0) return [0];
  const fib = [0, 1];
  for (let i = 2; i <= n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib.slice(0, n + 1);
}

function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function getPrimes(arr) {
  return arr.filter(isPrime);
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function getHCF(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((acc, num) => gcd(acc, num));
}

function lcm(a, b) {
  return Math.abs((a * b) / gcd(a, b));
}

function getLCM(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((acc, num) => lcm(acc, num));
}

async function getAIResponse(question) {
  try {
    if (!GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not set in .env');
      return 'error';
    }

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Answer in ONE word: ${question}`
              }
            ]
          }
        ]
      },
      { timeout: 10000 }
    );
    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || 'unknown';
    return text.trim().split(/\s+/)[0].toLowerCase();
  } catch (error) {
    console.error('Gemini API Error:', error.response?.data || error.message);
    return 'error';
  }
}

app.post('/bfhl', async (req, res) => {
  try {
    const operationKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
    const providedKeys = operationKeys.filter(key => key in req.body);

    if (providedKeys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: CHITKARA_EMAIL,
        error: 'Exactly one operation key must be provided'
      });
    }

    const operation = providedKeys[0];
    let data = {};

    try {
      if (operation === 'fibonacci') {
        const input = req.body.fibonacci;
        if (!Number.isInteger(input) || input < 0) {
          throw new Error('fibonacci must be a non-negative integer');
        }
        data = { fibonacci: generateFibonacci(input) };
      }
      else if (operation === 'prime') {
        const input = req.body.prime;
        if (!Array.isArray(input) || !input.every(n => Number.isInteger(n))) {
          throw new Error('prime must be an array of integers');
        }
        data = { prime: getPrimes(input) };
      }
      else if (operation === 'lcm') {
        const input = req.body.lcm;
        if (!Array.isArray(input) || input.length === 0 || !input.every(n => Number.isInteger(n) && n !== 0)) {
          throw new Error('lcm must be a non-empty array of non-zero integers');
        }
        data = { lcm: getLCM(input) };
      }
      else if (operation === 'hcf') {
        const input = req.body.hcf;
        if (!Array.isArray(input) || input.length === 0 || !input.every(n => Number.isInteger(n) && n !== 0)) {
          throw new Error('hcf must be a non-empty array of non-zero integers');
        }
        data = { hcf: getHCF(input) };
      }
      else if (operation === 'AI') {
        const input = req.body.AI;
        if (typeof input !== 'string' || input.trim().length === 0) {
          throw new Error('AI must be a non-empty string');
        }
        const aiResponse = await getAIResponse(input);
        data = { AI: aiResponse };
      }

      return res.status(200).json({
        is_success: true,
        official_email: CHITKARA_EMAIL,
        data
      });
    } catch (validationError) {
      return res.status(400).json({
        is_success: false,
        official_email: CHITKARA_EMAIL,
        error: validationError.message
      });
    }
  } catch (error) {
    return res.status(500).json({
      is_success: false,
      official_email: CHITKARA_EMAIL,
      error: 'Internal server error'
    });
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: CHITKARA_EMAIL
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
