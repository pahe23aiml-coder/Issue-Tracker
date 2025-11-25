const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");

// READ
router.get("/", async (req, res) => {
  const issues = await Issue.find();
  res.json(issues);
});

// CREATE
router.post("/", async (req, res) => {
  const issue = new Issue(req.body);
  await issue.save();
  res.json(issue);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Issue.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Issue.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;
