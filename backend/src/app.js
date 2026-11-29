const express = require("express"); //use to create server and API endpoints
const cors = require("cors"); //helps frontend communicate with backend without any issues

// The Express app is created here (without starting it or connecting to MongoDB)
// so automated tests can import it and send requests to it.
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "ResQPlate API is running"
  });
});

module.exports = app;
