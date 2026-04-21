import express from "express";
import { prisma } from "./prisma/prisma.mjs";

const app = express();
const PORT = 5000;

app.use(express.json());

app.post("/signup", async (req, res) => {
  console.log(req.body);
  const user = await prisma.user.create({
    data: {
      email: req.body.email,
      name: req.body.name,
      password: req.body.password,
    },
  });
  res.json({ great: "Nasta backend chal raha hai " });
});

app.post("/login", async (req, res) => {
  const user = await prisma.user.findUnique({
    where: {
      eamil: req.body.email,
    },
  });
  if (!user) {
    res.status(404).json({
      error: "usernot found",
    });
    return;
  }
  if (user.password !== req.body.password) {
    res.status(401).json({
      error: "password not matched",
    });
    return;
  }
  res.json({ message: "login successful" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
