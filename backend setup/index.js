import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  console.log("Request received at /");
  res.send([{ message: "Hello, World!" }]);
});
app.get("/about", (req, res) => {
  res.send([{ message: "hi" }]);
});
app.post("/data", (req, res) => {
  console.log("Data received:", req.body);
  res.send({ status: "Data received successfully" });
});
app.listen(3000, () => console.log("Server is running on port 3000"));
