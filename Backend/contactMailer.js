import nodemailer from 'nodemailer';

function compose({ name, email, subject, message }) {
  return {
    subject: subject || 'E-Cell website enquiry',
    text: `Name: ${name}\n\n${message}`,
    replyTo: email || undefined,
  };
}

export function createContactMailer(env) {
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, EMAIL_USER, EMAIL_PASS } = env;

  if (RESEND_API_KEY) {
    if (!CONTACT_FROM || !CONTACT_TO) return null;

    return async (contact) => {
      const { subject, text, replyTo } = compose(contact);
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ from: CONTACT_FROM, to: [CONTACT_TO], subject, text, reply_to: replyTo }),
        signal: AbortSignal.timeout(12_000),
      });
      await response.body?.cancel();
      if (!response.ok) throw new Error('Email API rejected the request', { cause: response.status });
    };
  }

  if (!EMAIL_USER || !EMAIL_PASS) return null;

  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  return (contact) => transport.sendMail({
    ...compose(contact),
    from: EMAIL_USER,
    to: EMAIL_USER,
  });
}
