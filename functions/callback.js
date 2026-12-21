// Yönetim paneli (Sveltia CMS) için GitHub girişi: 2. adım (GitHub buraya geri döner).
import worker from './_lib/sveltia-auth.js';
export const onRequest = (context) => worker.fetch(context.request, context.env);
