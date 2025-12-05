const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

router.post('/', async (req, res) => {
  const { name, email, service, message } = req.body;

  // Configuration for Nodemailer
  // In a real app, use environment variables
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `New Lead: ${service} - ${name}`,
    text: `You have a new message from ${name} (${email}) regarding ${service}:\n\n${message}`,
  };

  try {
    // Check if credentials are set, if not just log
    if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your-email@gmail.com') {
        console.log("Mock Email Sent:", mailOptions);
        return res.status(200).json({ message: 'Email sent successfully (Mock)' });
    }

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

module.exports = router;
