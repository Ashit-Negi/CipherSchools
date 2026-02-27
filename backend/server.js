const express = require("express");
const cors = require("cors");

const connectMongo = require("./config/mongo");
const queryRoutes = require("./routes/queryRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const hintRoutes = require("./routes/hintRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectMongo();

app.use("/api/query", queryRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/hint", hintRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
