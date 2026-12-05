# Lingua3D – AI-Powered Text Translator

A modern, interactive, 3D glassmorphic language translator web application built with **React.js**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **RapidAPI**.

## Features

- **Real-time Translation via RapidAPI**: Translates English text into Hindi, Spanish, French, German, Japanese, Korean, Chinese, Arabic, Italian, Portuguese, and Russian (with bidirectional swapping).
- **3D Glassmorphism UI**: Animated multi-stop gradient background, floating 3D spheres, glowing orbs, subtle mouse parallax, and interactive card tilt effects.
- **Dark & Light Themes**: Toggle between futuristic dark mode and crisp light mode from the navbar.
- **Favourite Languages**: Star/unstar languages in the dropdown to pin them to the quick-select bar.
- **Recent Translation History**: Automatically saves your last 5 translations in `localStorage` with one-click restore and copy.
- **Text-to-Speech (TTS)**: Listen to translated output using the browser's Web Speech API in the selected target language.
- **Copy & Export**: One-click copy for both input and output text, plus `.txt` file download.
- **Toast Notifications & Validation**: Clear feedback for copy actions, empty input, missing API key, and API errors.

## Project Structure

```text
src/
  components/
    Background3D.jsx
    FeaturesAbout.jsx
    Footer.jsx
    Hero.jsx
    LanguageSelector.jsx
    Navbar.jsx
    Toast.jsx
    TranslationHistory.jsx
    Translator.jsx
  constants/
    languages.js
  services/
    translationService.js
  App.jsx
  index.css
  main.jsx
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your RapidAPI Key

1. Create a free account on [RapidAPI](https://rapidapi.com/).
2. Search for **Google Translate** (`google-translate1.p.rapidapi.com`) and subscribe to a plan (the free tier is available for testing).
3. Copy your **X-RapidAPI-Key** from the API's endpoint dashboard.

### 3. Configure Environment Variables

Copy `.env.example` to `.env` (or edit the existing `.env` file) in the project root:

```env
VITE_RAPIDAPI_KEY=5d9034120cmsha6fd86478feefd8p1d6f5bjsna7186331c146
VITE_RAPIDAPI_HOST=translateai.p.rapidapi.com
```

> **Note:** Restart the Vite dev server after editing `.env` so Vite picks up the updated environment variables.

### 4. Run the Application

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

### 5. Build for Production

```bash
npm run build
```
