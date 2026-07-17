const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");

const usersFile = path.join(__dirname, "../users.json");

// Read users from users.json
function getUsers() {
  if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, "[]");
  }

  const data = fs.readFileSync(usersFile, "utf8");
  return JSON.parse(data);
}

// Save users to users.json
function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// ================= REGISTER =================
exports.registerUser = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  // Validation
  if (!name || !email || !password || !confirmPassword) {
    return res.status(400).send("All fields are required.");
  }

  if (password.length < 8) {
    return res.status(400).send("Password must be at least 8 characters.");
  }

  if (password !== confirmPassword) {
    return res.status(400).send("Passwords do not match.");
  }

  const users = getUsers();

  // Check duplicate email
  const existingUser = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );

  if (existingUser) {
    return res.status(400).send("Email already registered.");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
  };

  users.push(newUser);
  saveUsers(users);

  res.status(201).send("Registration Successful!");
};

// ================= LOGIN =================
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  const users = getUsers();

  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );

  if (!user) {
    return res.status(401).send("Email not found.");
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.status(401).send("Incorrect password.");
  }

  // Save user in session
  req.session.user = user;

  res.redirect("/dashboard");
};

// ================= LOGOUT =================
exports.logoutUser = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
};