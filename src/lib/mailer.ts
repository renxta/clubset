import nodemailer from "nodemailer";

type VerificationEmailInput = {
  to: string;
  code: string;
  displayName?: string | null;
};

type VerificationEmailResult = {
  sent: boolean;
  reason?: "smtp-not-configured" | "smtp-send-failed";
};

const parseBool = (value: string | undefined, fallback: boolean) => {
  if (!value) return fallback;
  return value.toLowerCase() === "true";
};

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpSecure = parseBool(process.env.SMTP_SECURE, smtpPort === 465);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const smtpFrom = process.env.SMTP_FROM;

const smtpConfigured = Boolean(
  smtpHost && Number.isFinite(smtpPort) && smtpUser && smtpPass && smtpFrom
);

let transporter: nodemailer.Transporter | null = null;

const getTransporter = () => {
  if (!smtpConfigured) return null;
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  return transporter;
};

export const sendVerificationEmail = async ({
  to,
  code,
  displayName,
}: VerificationEmailInput): Promise<VerificationEmailResult> => {
  const mailer = getTransporter();
  if (!mailer || !smtpFrom) {
    return { sent: false, reason: "smtp-not-configured" };
  }

  try {
    const safeName = displayName || "Jugador";

    await mailer.sendMail({
      from: smtpFrom,
      to,
      subject: "Código de verificación Clubset",
      text: `Hola ${safeName}, tu código de verificación es: ${code}. Este código expira en 10 minutos.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; color: #111;">
          <h2 style="margin-bottom: 12px;">Clubset - Verificación de cuenta</h2>
          <p>Hola <strong>${safeName}</strong>,</p>
          <p>Tu código de verificación es:</p>
          <p style="font-size: 28px; letter-spacing: 3px; font-weight: 700; margin: 16px 0;">${code}</p>
          <p>Este código expira en 10 minutos.</p>
        </div>
      `,
    });

    return { sent: true };
  } catch {
    return { sent: false, reason: "smtp-send-failed" };
  }
};
