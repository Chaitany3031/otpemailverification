const transporter = require('./emailconfig')
const sendVerificationCode = async (email,verficationCode) => {
    try {
        const res = await transporter.sendMail({
    from: '"CK" <chaitanyamhatre2349@gmail.com>',
    to: email,
    subject: "Verfication Code",
    text: "Verfication Code", // plain‑text body
    html: verficationCode, // HTML body
  });
  console.log("code sent")
    } catch (error) {
        console.log("error")
    }
}

module.exports = sendVerificationCode