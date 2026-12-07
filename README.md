# VisionX AI

An original, responsive AI video-generation web app.

## Stack
- HTML, CSS and vanilla JavaScript frontend
- Vercel serverless API
- Replicate API integration scaffold
- GitHub for source control and Vercel for hosting

## Local development
1. Install Node.js.
2. Run `npm install`.
3. Install Vercel CLI: `npm i -g vercel`.
4. Add `REPLICATE_API_TOKEN` and `REPLICATE_MODEL_VERSION` to your Vercel environment.
5. Run `vercel dev`.

## AI provider setup
The API routes use Replicate's predictions API. Set a compatible video model version in `REPLICATE_MODEL_VERSION`. Model input fields can differ; verify the selected model's input schema before production use. Never expose provider tokens in frontend code or commit real secrets.

## Deploy
Import this repository into Vercel. Add the environment variables in Project Settings, then deploy.
