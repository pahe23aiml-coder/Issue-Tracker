const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const issueRoutes = require("./routes/issueRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/issues", issueRoutes);

app.listen(5000, () => console.log("Backend running on 5000 🚀"));
