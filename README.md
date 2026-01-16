<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set `VITE_GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy

### Option A: Vercel / Netlify (easiest)

1. Push the project to GitHub.
2. Import it into Vercel or Netlify.
3. Add an environment variable: `VITE_GEMINI_API_KEY`.
4. Deploy.

### Option B: Google Cloud Run (Docker)

This repo includes a `Dockerfile` so you can deploy a static build on Cloud Run.

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/chartgenius
gcloud run deploy chartgenius \
  --image gcr.io/YOUR_PROJECT_ID/chartgenius \
  --platform managed \
  --region us-west1 \
  --allow-unauthenticated
```

In Cloud Run, set an env var: `VITE_GEMINI_API_KEY`.

> Security note: putting an API key in a browser app means it can be extracted by advanced users.
> For production, proxy requests through a backend (e.g., n8n webhook) so the key stays private.
