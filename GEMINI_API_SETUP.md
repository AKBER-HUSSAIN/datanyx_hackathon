# Gemini API Setup Guide

This guide will help you set up the Gemini API for the AI chat assistant feature.

## Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key (it will look like: `AIzaSy...`)

## Step 2: Add API Key to Backend

1. Navigate to the `backend` directory
2. Open or create the `.env` file
3. Add the following line:

```env
GEMINI_API_KEY=your-api-key-here
```

Replace `your-api-key-here` with your actual API key from Step 1.

Example:
```env
GEMINI_API_KEY=AIzaSyD1234567890abcdefghijklmnopqrstuvwxyz
```

## Step 3: Install Backend Dependencies

Make sure you have the Google Genai package installed:

```bash
cd backend
pip install -r requirements.txt
```

Or install it directly:

```bash
pip install google-genai==0.2.0
```

## Step 4: Restart Backend Server

After adding the API key, restart your FastAPI backend server:

```bash
cd backend
uvicorn main:app --reload
```

## Step 5: Test the Chat Assistant

1. Start your frontend: `npm run dev`
2. Log in to your account
3. Click the chat assistant button (bottom right)
4. Try asking a question like "How can I estimate my taxes?"

## Troubleshooting

### Error: "Gemini API key not configured"

- Make sure you've added `GEMINI_API_KEY` to your `backend/.env` file
- Restart the backend server after adding the key
- Check that there are no extra spaces or quotes around the API key

### Error: "Gemini model not initialized"

- Verify your API key is correct
- Check that the `google-generativeai` package is installed
- Make sure you're using a valid API key from Google AI Studio

### Chat not responding

- Check the backend console for error messages
- Verify your API key has the necessary permissions
- Make sure your internet connection is working (API calls go to Google's servers)

## Security Notes

⚠️ **Important**: Never commit your `.env` file to version control!

- The `.env` file should already be in `.gitignore`
- Keep your API key secret
- If you accidentally commit it, regenerate the key immediately

## API Usage

The Gemini API is used for:
- Answering financial questions
- Providing tax guidance
- Explaining app features
- Giving savings advice

The assistant maintains conversation context (last 5 messages) to provide better responses.

