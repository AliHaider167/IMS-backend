require("dotenv").config();
const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/config/mongo-connection");

const port = process.env.PORT || 5000;

const server = http.createServer(app);
connectDB();

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
