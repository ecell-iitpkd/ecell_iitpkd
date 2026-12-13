import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/submit', async (req, res) => {
  const { name, email = '', subject = '', message } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2 ||
      typeof message !== 'string' || message.trim().length < 5 ||
      typeof email !== 'string' || (email.trim() && !/^[^\s@]+@[^\s@]+$/.test(email.trim())) ||
      typeof subject !== 'string' || /[\r\n]/.test(subject)) {
    return res.status(400).json({ success: false, message: 'Please check the form fields and try again.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: subject.trim() || 'E-Cell website enquiry',
      text: `Name: ${name.trim()}\n\n${message.trim()}`,
      replyTo: email.trim() || undefined
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Contact email delivery failed:', error.code ?? 'unknown error');
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
