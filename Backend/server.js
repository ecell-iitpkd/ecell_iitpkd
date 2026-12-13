import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { rateLimit } from 'express-rate-limit';
import { createContactMailer } from './contactMailer.js';

dotenv.config();

const app = express();
const frontendOrigin = process.env.FRONTEND_URL?.trim().replace(/\/+$/, '')
  || (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5173');
const sendContactMail = createContactMailer(process.env);
const proxyHops = Number(process.env.TRUST_PROXY_HOPS || 0);

app.disable('x-powered-by');
if (Number.isSafeInteger(proxyHops) && proxyHops > 0) {
  app.set('trust proxy', proxyHops);
}

app.use((_req, res, next) => {
  res.set({
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  next();
});

const rateLimitMessage = {
  success: false,
  message: 'Too many messages. Try again later or email us directly.',
};
const requestLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: rateLimitMessage,
});
const deliveryLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 30,
  keyGenerator: () => 'contact-delivery',
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: rateLimitMessage,
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/submit', cors({
  origin: frontendOrigin || false,
  methods: ['POST'],
  allowedHeaders: ['Content-Type'],
}));

function allowContactRequest(req, res, next) {
  if (!frontendOrigin || !sendContactMail) {
    return res.status(503).json({ success: false, message: 'Contact delivery is currently unavailable.' });
  }
  if (req.get('origin') !== frontendOrigin) {
    return res.status(403).json({ success: false, message: 'This site cannot submit the contact form.' });
  }
  next();
}

function requireJson(req, res, next) {
  if (!req.is('application/json')) {
    return res.status(415).json({ success: false, message: 'Send the form as JSON.' });
  }
  next();
}

function validateContact(req, res, next) {
  const { name, email = '', subject = '', message } = req.body ?? {};
  if (![name, email, subject, message].every((value) => typeof value === 'string')
      || name.length > 100 || name.trim().length < 2
      || message.length > 3000 || message.trim().length < 5
      || email.length > 254 || (email.trim() && !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email.trim()))
      || subject.length > 150 || /[\x00-\x1F\x7F]/.test(subject)) {
    return res.status(400).json({ success: false, message: 'Please check the form fields and try again.' });
  }
  res.locals.contact = { name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim() };
  next();
}

app.post(
  '/submit',
  allowContactRequest,
  requestLimit,
  requireJson,
  express.json({ limit: '32kb', inflate: false }),
  validateContact,
  deliveryLimit,
  async (_req, res) => {
    try {
      await sendContactMail(res.locals.contact);
      res.json({ success: true, message: 'Message accepted for delivery.' });
    } catch (error) {
      console.error('Contact email delivery failed', error.code ?? error.cause ?? error.name);
      res.status(500).json({ success: false, message: 'Failed to send email' });
    }
  },
);

app.use((err, _req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ success: false, message: 'The message is too large.' });
  }
  if (err.status === 400 || err.status === 415) {
    return res.status(err.status).json({ success: false, message: 'The form data could not be read.' });
  }
  console.error('Contact request failed', err.code ?? err.name);
  return res.status(500).json({ success: false, message: 'The request could not be completed.' });
});

const PORT = process.env.PORT || 3000;
if (!frontendOrigin || !sendContactMail) {
  console.warn('Contact delivery is disabled until the frontend origin and mail settings are configured.');
}
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
