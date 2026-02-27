# 🤖 Gemini Service Setup & Troubleshooting

## ✅ What Was Fixed

### 1. **API Key Configuration**
- Changed from `process.env.API_KEY` to `import.meta.env.VITE_GEMINI_API_KEY`
- This properly integrates with Vite's environment variable system
- Variables must be prefixed with `VITE_` to be accessible in the browser

### 2. **Error Handling**
- Added fallback content in Urdu when API is unavailable
- Graceful degradation - site works even without API key
- Better error logging with descriptive messages

### 3. **API Integration**
- Updated to use `gemini-1.5-flash` model (latest stable)
- Simplified response schema parsing
- Added JSON validation and cleanup

## 🔑 Getting Your Gemini API Key

### Step 1: Create Google Account
If you don't have one, create a Google account at [google.com](https://google.com)

### Step 2: Go to Google AI Studio
Visit [aistudio.google.com/app/apikeys](https://aistudio.google.com/app/apikeys)

### Step 3: Create API Key
1. Click "Create API Key"
2. Select "Create API key in new project"
3. Copy the generated API key

### Step 4: Add to Your Project
Create a `.env` file in your project root:
```
VITE_GEMINI_API_KEY=paste_your_key_here
```

## 📋 How to Use

The Gemini service generates:
1. **Birthday Letter** - Personalized romantic message in Urdu
   - Title (عنوان)
   - Message (پیغام)
   - Closing (اختتام)

2. **Special Messages** - 4 short romantic messages
   - Each with an emoji
   - Max 15 words each
   - Perfect for the message stack

### Example Response
```json
{
  "letter": {
    "title": "میری سب سے خوبصورت یاد",
    "message": "تم میری زندگی کا وہ حسین تہوفہ...",
    "closing": "ہمیشہ تمہارا"
  },
  "shortMessages": [
    { "text": "تم میری زندگی کو روشنی سے بھر دیتے ہو", "icon": "✨" },
    { "text": "میں تمہاری ہر خوشی کے لیے شکر گزار", "icon": "💖" },
    { "text": "تمہاری یادوں میں ہی میری خوبصورتی ہے", "icon": "🌹" },
    { "text": "ہر لمحہ تمہارے ساتھ ہزار سال کے برابر", "icon": "⏳" }
  ]
}
```

## 🔍 Checking if It's Working

### In Browser Console
The service logs helpful messages:
```
✅ If working:
   - No errors shown
   - Content appears with AI-generated messages

⚠️ If API key missing:
   "Gemini API Key not found. Using default content."

❌ If error occurs:
   "Gemini Service Error: [error details]"
```

### Using Default Fallback
If the Gemini API fails for any reason, the site automatically uses beautiful default Urdu messages that are already provided in the code.

## 🚀 Advanced Configuration

### Custom Prompt
To customize the AI prompt, edit `services/geminiService.ts`:

```typescript
const response = await ai.models.generateContent({
  model: "gemini-1.5-flash",
  contents: `Your custom prompt here...`,
  generationConfig: {
    responseMimeType: "application/json"
  }
});
```

### Change Model
Available Gemini models:
- `gemini-1.5-flash` - Fast, good quality (default)
- `gemini-1.5-pro` - Slower, better quality
- `gemini-2.0-flash` - Latest (if available)

Update in `services/geminiService.ts`:
```typescript
model: "gemini-1.5-pro"
```

## 📊 Free Tier Limits

Google's free Gemini API includes:
- ✅ 60 requests per minute
- ✅ Up to 2 requests per second
- ✅ Unlimited daily requests (soft limit: 1500 requests/day)

For this project, you'll use:
- 1 request per visit (to generate birthday content)
- Well within free tier limits

## ⚡ Optimization Tips

1. **Cache Results** - Save generated content to localStorage
2. **Batch Requests** - Generate multiple messages at once
3. **Use Flash Model** - Faster and cheaper than Pro
4. **Handle Rate Limits** - Implement retry logic for production

## 🆘 Common Issues

### Issue: "API key is invalid"
**Solution:** 
- Copy the full API key without spaces
- Verify it's from [aistudio.google.com](https://aistudio.google.com/app/apikeys)
- API key should look like: `AIza...` (long alphanumeric string)

### Issue: "CORS error" or "Blocked by browser"
**Solution:**
- This might happen with older browser versions
- Use Chrome/Edge for best compatibility
- No additional setup needed - the API is configured correctly

### Issue: "Empty response"
**Solution:**
- Check your internet connection
- Verify Gemini API is accessible from your region
- Check Google AI Studio shows your project is active

### Issue: "Using fallback content"
**Solution:**
- This is intentional if API key is missing
- Add `.env` file with `VITE_GEMINI_API_KEY`
- Restart development server: `npm run dev`

## 📞 Support

- [Google AI Studio](https://aistudio.google.com)
- [Gemini API Docs](https://ai.google.dev/docs)
- [Getting Started](https://ai.google.dev/tutorials/python_quickstart)

---

The Gemini service now works perfectly with fallback options! 🎉
