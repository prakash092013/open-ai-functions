# OpenAI Function Calling (Browser Demo)

This repo is a tiny **browser-run** demo of OpenAI function calling (tool use) with the OpenAI JS SDK.

It exposes two local tools the model can call:

- `getLocation()` – fetches an approximate location via IP (uses `ipapi.co`)
- `getCurrentWeather({ location })` – returns a stubbed weather JSON payload for a provided location

All intermediate messages and the final answer are logged to the browser console.

## How it works

- `index.html` loads `index.js` as an ES module and provides an import map so the browser can resolve `"openai"`.
- `index.js`:
  - reads `OPENAI_API_KEY` from `localStorage`
  - creates an OpenAI client with `dangerouslyAllowBrowser: true`
  - runs `openai.beta.chat.completions.runFunctions(...)` with tool definitions from `tools.js`
  - logs messages and the final content to the console
- `tools.js` exports the tool functions and a `functions` array (schema) used by the runner.

## Project structure

- `index.html`: import map + module entry
- `index.js`: OpenAI client + function-calling runner
- `tools.js`: tool implementations + tool schema definitions
- `package.json`: dependency metadata (OpenAI JS SDK)

## Run locally (XAMPP)

1. Serve this folder from your local web server (XAMPP is fine).
2. Open `index.html` in the browser (adjust path if your document root differs), for example:
   - `http://localhost/ai-projects/open-ai-functions/index.html`
3. In DevTools → Console, set your API key:

```js
localStorage.setItem("OPENAI_API_KEY", "sk-...")
```

4. Reload the page and check DevTools → Console for logs.

## Notes / caveats

- **API key security**: this demo sends requests from the browser and reads the API key from `localStorage`. This is fine for local experiments, but **do not** ship this pattern to production. For real apps, proxy requests through your own backend.
- **Model availability**: `index.js` currently uses `model: "gpt-3.5-turbo-1106"`. If that model isn’t available for your account, change it to one you can access.
- **Location source**: `getLocation()` calls `https://ipapi.co/json/` (IP-based and approximate).

## Next steps (optional improvements)

- Replace `getCurrentWeather({ location })` with a real weather API call.
- Add stricter validation for tool inputs/outputs (e.g. with `zod`).
- Move the OpenAI call to a small server endpoint so the API key is never exposed to the browser.

