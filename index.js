import express from "express";

const app = express();

const PORT = process.env.PORT ?? 8080;

app.get("/", (req, res) => {
  return res.json({ msg: "hello from server auto deployed" });
});

app.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
