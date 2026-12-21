// Yönetim paneli (Sveltia CMS) için GitHub girişi: 1. adım.
// Kod: https://github.com/sveltia/sveltia-cms-auth (MIT lisansı, functions/_lib içinde).
// Cloudflare Pages ortam değişkenleri: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, ALLOWED_DOMAINS
import worker from './_lib/sveltia-auth.js';
export const onRequest = (context) => worker.fetch(context.request, context.env);
