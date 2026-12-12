# Njoy Holidayz — Frontend

Modern tour & travel platform built with **React 19**, **Vite**, **TanStack Router**, and **Tailwind CSS v4**.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Outputs static assets to `dist/`.

## Deployment (Vercel)

Configured via `vercel.json`:
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Root Directory**: `.` (when deploying `njoyHolidays-frontend` repo directly)
