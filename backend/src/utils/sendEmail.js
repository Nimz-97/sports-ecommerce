const nodemailer = require('nodemailer');

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isTransientSmtpError = (error) => {
  const message = (error?.message || '').toLowerCase();
  return (
    message.includes('querya etimeout') ||
    message.includes('etimeout') ||
    message.includes('esocket') ||
    message.includes('enotfound') ||
    message.includes('eai_again')
  );
};

const sendEmail = async ({ to, subject, text }) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SMTP_FROM) {
    throw new Error('SMTP configuration missing. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM');
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await transporter.sendMail({
        from: SMTP_FROM,
        to,
        subject,
        text
      });
      return;
    } catch (error) {
      const shouldRetry = isTransientSmtpError(error) && attempt < maxAttempts;
      if (!shouldRetry) {
        throw error;
      }

      await wait(700 * attempt);
    }
  }
};

module.exports = sendEmail;
