import nodemailer, { type Transporter } from "nodemailer";

export type MailMessage = {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
};

/** Outbound e-mail. SMTP in production; an in-memory outbox in tests and when SMTP is not configured. */
export interface Mailer {
  readonly configured: boolean;
  send(message: MailMessage): Promise<void>;
}

export const MAILER = Symbol("MAILER");

export class SmtpMailer implements Mailer {
  readonly configured = true;
  private readonly transport: Transporter;
  constructor(smtpUrl: string, private readonly from: string) {
    this.transport = nodemailer.createTransport(smtpUrl);
  }
  async send(m: MailMessage) {
    await this.transport.sendMail({ from: this.from, to: m.to, subject: m.subject, html: m.html, text: m.text, headers: m.headers });
  }
  close() {
    this.transport.close();
  }
}

/** Keeps messages in memory. Used by tests, and as an explicit "not configured" mailer that refuses to send. */
export class MemoryMailer implements Mailer {
  readonly outbox: MailMessage[] = [];
  constructor(readonly configured = true, private readonly failFor: (m: MailMessage) => boolean = () => false) {}
  async send(m: MailMessage) {
    if (!this.configured) throw new Error("mail is not configured (SMTP_URL and MAIL_FROM)");
    if (this.failFor(m)) throw new Error("simulated delivery failure");
    this.outbox.push(m);
  }
}

export function createMailer(env: { SMTP_URL?: string; MAIL_FROM?: string }): Mailer {
  return env.SMTP_URL && env.MAIL_FROM ? new SmtpMailer(env.SMTP_URL, env.MAIL_FROM) : new MemoryMailer(false);
}
