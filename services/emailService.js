// mailService.js
const nodemailer = require("nodemailer");
require("dotenv").config();

class MailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST || "smtp.gmail.com",
      port: process.env.MAIL_PORT || 587,
      secure: false, // true for 465, false for 587
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  async sendMail(to, subject, text, html) {
    try {
      const info = await this.transporter.sendMail({
        from: `"SafeTrip Guardian" <${process.env.MAIL_USER}>`,
        to,
        subject,
        text,
        html,
      });
      console.log("✅ Email sent:", info.messageId);
      return info;
    } catch (err) {
      console.error("❌ Error sending mail:", err.message);
      throw err;
    }
  }
}

module.exports = new MailService();
