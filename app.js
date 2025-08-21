const express = require("express");
const db = require("./utils/sqlConnection");
const port = 3000;
const app = express();
const studentRoute = require("./routes/student.routes");
const studentModel = require("./models/student.models");
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from server");
});

app.use("/students", studentRoute);

db.sync({ force: false })
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on ${port}`);
    });
  })
  .catch((err) => {
    console.log("Sync err: ", err);
  });
