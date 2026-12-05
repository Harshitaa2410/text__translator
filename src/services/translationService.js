/**
 * Decode common HTML entities returned by translation APIs.
 */
function decodeHtmlEntities(text) {
  if (!text || typeof document === 'undefined') return text;
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
}

/**
 * Build endpoint URL, request body, and response extractor for the configured RapidAPI host.
 */
function getProviderConfig(apiHost, { text, sourceLang, targetLang }) {
  if (apiHost.includes('translateai.p.rapidapi.com')) {
    return {
      url: `https://${apiHost}/google/translate/json`,
      body: {
        origin_language: sourceLang,
        target_language: targetLang,
        json_content: { text },
      },
      extractTranslation: (data) => data?.translated_json?.text,
    };
  }

  return {
    url: `https://${apiHost}/language/translate/v2`,
    body: {
      q: text,
      source: sourceLang,
      target: targetLang,
      format: 'text',
    },
    extractTranslation: (data) => data?.data?.translations?.[0]?.translatedText,
  };
}

/**
 * Translate text using the configured RapidAPI translation endpoint.
 *
 * @param {Object} params
 * @param {string} params.text - Text to translate
 * @param {string} params.sourceLang - ISO 639-1 source language code (e.g. 'en')
 * @param {string} params.targetLang - ISO 639-1 target language code (e.g. 'es')
 * @returns {Promise<string>} Translated text
 */
export async function translateText({ text, sourceLang = 'en', targetLang }) {
  const apiKey = import.meta.env.VITE_RAPIDAPI_KEY?.trim();
  const apiHost =
    import.meta.env.VITE_RAPIDAPI_HOST?.trim() || 'translateai.p.rapidapi.com';

  if (!apiKey || apiKey === 'your_api_key') {
    throw new Error(
      'RapidAPI key is missing. Add VITE_RAPIDAPI_KEY to your .env file and restart the dev server.'
    );
  }

  if (!text || !text.trim()) {
    throw new Error('Please enter some text to translate.');
  }

  if (!targetLang) {
    throw new Error('Please select a target language.');
  }

  const { url, body, extractTranslation } = getProviderConfig(apiHost, {
    text,
    sourceLang,
    targetLang,
  });

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-rapidapi-host': apiHost,
      'x-rapidapi-key': apiKey,
    },
    body: JSON.stringify(body),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        'Invalid or unauthorized RapidAPI key. Please verify your VITE_RAPIDAPI_KEY and API subscription.'
      );
    }
    if (response.status === 429) {
      throw new Error(
        'RapidAPI rate limit exceeded. Please wait a moment or check your RapidAPI plan quota.'
      );
    }
    const apiMessage =
      data?.message || data?.error?.message || data?.detail?.[0]?.msg;
    throw new Error(apiMessage || `Translation request failed (HTTP ${response.status}).`);
  }

  const translatedText = extractTranslation(data);
  if (typeof translatedText !== 'string') {
    throw new Error('Unexpected response format from translation API.');
  }

  return decodeHtmlEntities(translatedText);
}

/**
 * Check whether the RapidAPI key is configured in environment variables.
 */
export function isApiKeyConfigured() {
  const apiKey = import.meta.env.VITE_RAPIDAPI_KEY?.trim();
  return Boolean(apiKey && apiKey !== 'your_api_key');
}
