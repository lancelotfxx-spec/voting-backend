const express = require("express");
const fs = require("fs");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

const FILE = "users.json";

// ================= REGISTER =================
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const users = JSON.parse(fs.readFileSync(FILE));

  const userExists = users.find(u => u.username === username);
  if (userExists) {
    return res.json({ message: "Username sudah ada" });
  }

  const hashed = await bcrypt.hash(password, 10);

  users.push({
    id: users.length + 1,
    username,
    password: hashed
  });

  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));

  res.json({ message: "Register berhasil" });
});

// ================= LIHAT SEMUA USER =================
app.get("/users", (req, res) => {
  const users = JSON.parse(fs.readFileSync(FILE));
  res.json(users);
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
