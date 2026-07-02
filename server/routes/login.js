const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const router = express.Router();
const admin = require("../model/admin");
const student = require("../model/student");

const data = admin.find().then(() => {
  console.log("found sucessfully");
});

router.get("/", async (req, res) => {
  if (mongoose.connection.readyState == 1) {
    return res.send(true);
  } else {
    await new Promise((resolve) => {
      mongoose.connection.once("connected", resolve);
    });
    console.log("connected dude");
  }

  return res.send(true);
});

router.post("/", async (req, res) => {
  console.log("BODY:", req.body);

  try {
    if (req.body.user == "Student") {
      const student_pass = await student.findOne({ id: req.body.id });

      console.log("STUDENT DATA:", student_pass);

      if (
        student_pass != null &&
        (await student_pass.comparepassword(req.body.password))
      ) {
        console.log("STUDENT LOGIN SUCCESS");

        const token_data = { user: req.body.user, id: req.body.id };
        const token = jwt.sign(token_data, process.env.JWT_SECRET_KEY, {
          expiresIn: "1h",
        });

        return res.status(200).json({ token });
      } else {
        console.log("STUDENT LOGIN FAILED");
        return res.status(401).json({
          message: "Invalid Credential",
        });
      }
    } else {
      const student_data = await admin.findOne({});

      console.log("DB DATA:", student_data);

      if (
        student_data &&
        student_data.teacher_id == req.body.id &&
        student_data.teacher_password == req.body.password
      ) {
        console.log("TEACHER LOGIN SUCCESS");

        const token_data = { user: "teacher", id: req.body.id };
        const token = jwt.sign(token_data, process.env.JWT_SECRET_KEY, {
          expiresIn: "1h",
        });

        return res.status(200).json({ token });
      } else {
        console.log("TEACHER LOGIN FAILED");

        return res.status(401).json({
          message: "Invalid Credential",
        });
      }
    }
  } catch (err) {
    console.error("LOGIN ERROR:", err);

    return res.status(500).json({
      message: "Server Error",
      error: err.message,
    });
  }
});

module.exports = router;