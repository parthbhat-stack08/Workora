const nodemailer = require("nodemailer");
let transporter;
function getTransport() {
  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS
  )
    throw new Error("SMTP is not configured");
  return (
    transporter ||
    (transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    }))
  );
}
exports.sendEmail = (options) =>
  getTransport().sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    ...options,
  });
exports.sendPasswordReset = (to, url) =>
  exports.sendEmail({
    to,
    subject: "Reset your Workora password",
    text: `Reset your password using this link: ${url}`,
  });
