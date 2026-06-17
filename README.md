<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Solve the Matter: Physics

An interactive calculator to explore the mathematics behind physics concepts like Elasticity, Surface Tension, and Viscosity, enhanced with AI-powered explanations from Gemini.

View your app in AI Studio: https://ai.studio/apps/drive/15kEI1zAJP8F563HhJ5DDraOlSnlDkcPC

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```
   npm install
   ```
2. Copy the example env file and add your Gemini API key:
   ```
   cp .env.example .env.local
   ```
   Then edit `.env.local` and set `VITE_GEMINI_API_KEY` to your key from https://aistudio.google.com/app/apikey
3. Run the app:
   ```
   npm run dev
   ```

## Security Notes

- **API key handling**: The Gemini API key is loaded via Vite's `import.meta.env` and exposed client-side. For production use, proxy API calls through a backend server to avoid exposing the key in browser source.
- **Never commit `.env` files** with real keys. Only `.env.example` (with empty placeholders) is tracked in git.
