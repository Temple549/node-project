const nodemailer = require('nodemailer');

// Configure the email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'YOUR_EMAIL@gmail.com',     // Replace with your actual email
    pass: 'YOUR_APP_PASSWORD'         // Replace with your email/app password
  }
});

// Configure the email options
const mailOptions = {
  from: 'YOUR_EMAIL@gmail.com',
  to: 'YOUR_EMAIL@gmail.com',        // Sending to yourself
  subject: 'Testing Node.js Nodemailer',
  text: 'Hello Node! Email sent successfully.'
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error sending email:', error);
  } else {
    console.log('Email sent successfully:', info.response);
  }
});