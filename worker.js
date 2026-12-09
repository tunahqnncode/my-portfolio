/**
 * Cloudflare Worker giriş noktası.
 * /api/contact isteklerini form fonksiyonuna yollar, geri kalan her şeyi
 * (HTML, CSS, JS, görseller) statik dosya olarak sunar.
 * Anahtarlar (RESEND_API_KEY vb.) Worker → Settings → Variables and Secrets'ta durur, tarayıcıya hiç gitmez.
 */
import { onRequestPost, onRequest } from "./functions/api/contact.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      return request.method === "POST" ? onRequestPost({ request, env }) : onRequest();
    }
    return env.ASSETS.fetch(request);
  },
};
