import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from 'url';
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize GenAI client on the server
const aiClient = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON
  app.use(express.json());

  // API Route for AI Mentor
  app.post('/api/mentor', async (req, res) => {
    const { messages, input } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: "Configuration Error", 
        message: "Gemini API Key is not configured on the server. Please check your environment variables." 
      });
    }

    try {
      // Build conversation context from history
      const historyText = messages
        .map((m: any) => `${m.role === 'user' ? 'Usuário' : 'Mentor'}: ${m.text}`)
        .join('\n');

      const prompt = `Você é um mentor bíblico sábio, compassivo e teologicamente fundamentado. 
Responda às perguntas do usuário com base nas escrituras, oferecendo consolo, direção e entendimento.
Use uma linguagem acolhedora e encorajadora.

Histórico recente da conversa:
${historyText}

Usuário: ${input}
Mentor:`;

      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.7,
        }
      });

      const text = response.text || "Desculpe, não consegui processar sua resposta no momento.";
      res.json({ text });
    } catch (error) {
      console.error("Erro ao chamar Gemini no servidor:", error);
      res.status(500).json({ error: "Falha ao gerar resposta do mentor." });
    }
  });

  // Helper to get redirect URI
  const getRedirectUri = (req: express.Request) => {
    // In AI Studio, APP_URL is injected. In local, fallback to localhost.
    const appUrl = process.env.APP_URL || `http://localhost:${PORT}`;
    return `${appUrl}/auth/callback`;
  };

  // API Routes for OAuth URLs
  app.get('/api/auth/:provider/url', (req, res) => {
    const { provider } = req.params;
    const redirectUri = getRedirectUri(req);
    let clientId = '';
    let providerUrl = '';
    let scope = '';

    switch (provider) {
      case 'google':
        clientId = process.env.GOOGLE_CLIENT_ID || '';
        providerUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
        scope = 'openid email profile';
        break;
      case 'facebook':
        clientId = process.env.FACEBOOK_CLIENT_ID || '';
        providerUrl = 'https://www.facebook.com/v12.0/dialog/oauth';
        scope = 'email public_profile';
        break;
      case 'apple':
        clientId = process.env.APPLE_CLIENT_ID || '';
        providerUrl = 'https://appleid.apple.com/auth/authorize';
        scope = 'name email';
        break;
      default:
        return res.status(400).json({ error: 'Invalid provider' });
    }

    if (!clientId || clientId.startsWith('YOUR_')) {
      return res.status(500).json({ 
        error: 'Configuration Error', 
        message: `Missing ${provider.toUpperCase()}_CLIENT_ID. Please configure it in your environment variables.` 
      });
    }

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: scope,
      state: provider,
    });

    if (provider === 'apple') {
      // Apple often requires form_post for the response mode
      params.append('response_mode', 'form_post');
    }

    const authUrl = `${providerUrl}?${params.toString()}`;
    res.json({ url: authUrl });
  });

  // Callback Handler (GET)
  app.get(['/auth/callback', '/auth/callback/'], (req, res) => {
    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
          <p>Authentication successful. Closing window...</p>
        </body>
      </html>
    `);
  });

  // Callback Handler (POST - for Apple)
  app.post(['/auth/callback', '/auth/callback/'], express.urlencoded({ extended: true }), (req, res) => {
    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
          <p>Authentication successful. Closing window...</p>
        </body>
      </html>
    `);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
