const express = require("express");
const router = express.Router();
const student = require("../model/student");
const { body } = require("express-validator");

router.post("/", async (req, res) => {

  body("id").escape().trim();
  body("name").escape().trim();
  body("email").escape().trim();
  body("phone_no").escape().trim();
  body("password").escape().trim();
  const data = new student(req.body);
  data
    .save()
    .then(() => {
      res.send(true);
    })
    .catch((err) => {
      console.error("error occured in add student data handling", err);
    });
});

module.exports = router;
