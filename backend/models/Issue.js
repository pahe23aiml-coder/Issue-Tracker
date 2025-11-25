const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  title: String,
  owner: String,
  status: String,
  created: String,
  effort: Number,
  due: String,
});

module.exports = mongoose.model("Issue", issueSchema);
