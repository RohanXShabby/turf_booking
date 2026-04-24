import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export interface EmailOptions {
  email: string;
  subject: string;
  message: string;
  html?: string;
}

export const sendEmail = async (options: EmailOptions) => {
  const mailOptions = {
    from: `"${process.env.EMAIL_FROM_NAME || 'Turf Booking'}" <${process.env.EMAIL_FROM}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html,
  };

  await transporter.sendMail(mailOptions);
};

export const sendCredentialsEmail = async (email: string, name: string, password: string, role: string) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e1e1e1; border-radius: 10px;">
      <h2 style="color: #000; text-align: center;">Welcome to Turf Booking</h2>
      <p>Hello <strong>${name}</strong>,</p>
      <p>Your account has been created successfully by the administrator as a <strong>${role}</strong>.</p>
      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p style="margin: 0;"><strong>Email:</strong> ${email}</p>
        <p style="margin: 10px 0 0 0;"><strong>Temporary Password:</strong> <code style="background: #eee; padding: 2px 4px; border-radius: 3px;">${password}</code></p>
      </div>
      <p>Please login to the admin panel using these credentials and change your password immediately.</p>
      <div style="text-align: center; margin-top: 30px;">
        <a href="${process.env.FRONTEND_URL}/login" style="background-color: #000; color: #fff; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Login to Dashboard</a>
      </div>
      <p style="margin-top: 30px; font-size: 12px; color: #777;">If you did not expect this email, please contact support.</p>
    </div>
  `;

  await sendEmail({
    email,
    subject: 'Your Access Credentials - Turf Booking',
    message: `Welcome ${name}. Your account has been created. Email: ${email}, Password: ${password}. Log in at ${process.env.FRONTEND_URL}/login`,
    html
  });
};
