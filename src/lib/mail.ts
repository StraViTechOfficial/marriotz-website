import nodemailer from "nodemailer";

/*
  Sends the website's enquiries through the firm's own mailbox (any SMTP account: Zoho, Google, others).
  Settings live in the host's environment, never in the code. See .env.example.
*/
const { SMTP_HOST = "smtp.zoho.in", SMTP_PORT = "465", SMTP_USER, SMTP_PASS, ENQUIRY_TO = "projects@marriotz.com" } = process.env;

export const mailReady = () => Boolean(SMTP_USER && SMTP_PASS);

export async function sendMail(mail: { subject: string; text: string; html: string; replyTo?: { name: string; address: string } }) {
  const port = Number(SMTP_PORT);
  const post = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
  });
  // From must be the mailbox itself, or mail servers mark it as forged; replies go to the visitor
  await post.sendMail({ from: { name: "Marriotz website", address: SMTP_USER! }, to: ENQUIRY_TO.split(",").map((x) => x.trim()), ...mail });
}
