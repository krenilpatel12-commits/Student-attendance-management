const express = require("express");
const router = express();
const student = require("../model/student");
const { body } = require("express-validator");

router.get("/", (req, res) => {
  student.find({}).then((data) => res.json(data));
});
router.put("/", async (req, res) => {
  const update = req.body;

  await Promise.all(
    update.map(async (item) => {
      await student.updateOne(
        { id: item.id },
        {
          $set: {
            attandance: item.attandance,
          },
        }
      );
    })
  );

  res.send(true);
});

router.delete("/", async (req, res) => {
  const id_array = req.body;

  await Promise.all(id_array.map((id) => student.deleteOne({ id: id })));
  res.send(true);
});

module.exports = router;
