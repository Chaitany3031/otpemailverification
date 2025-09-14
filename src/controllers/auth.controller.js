const sendVerificationCode = require("../middlewares/email");
const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");

async function res(req, res) {
  try {
    const { email, password, name } = req.body;

    // Validate required fields
    if (!email || !password || !name) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    // Check if user already exists
    const isUserExists = await userModel.findOne({ email });
    if (isUserExists) {
      return res.status(409).json({
        message: "email already in use",
      });
    }

    // Hash password and create user
    const hashedPassword = await bcrypt.hash(password, 10);
    const verficationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();
    const user = userModel({
      name,
      email,
      password: hashedPassword,
      verficationCode
    });
    await user.save();
    sendVerificationCode(user.email, verficationCode);
    return res.status(201).json({
      message: "user created",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "user not created",
      error: error.message,
    });
  }
}

async function verify(req,res) {
    try {
       const {code} = req.body 
         const user = await userModel.findOne({
            verficationCode:code
         })
         if(!user) {
            return res.status(400).json({
                message:"invalid code"
            })
         }
         user.isVerified = true
         user.verficationCode = ""
         await user.save()
         return res.status(200).json({
            message:"user verified"
         })
    } catch (error) {
        
    }
}

module.exports = {
  res,verify
};
