const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "chaitanyamhatre2349@gmail.com",
    pass: "ysry oilf hpgw zgrf",
  },
});


module.exports = transporter