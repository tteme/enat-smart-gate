import connection from "../config/db.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";

// register user
export const registerService = async (data) => {
  const { full_name, email,phone, password, role } = data;

  // check existing email
  const existing = await connection.query("SELECT * FROM users WHERE email=?", [
    email,
  ]);
  if (existing.length > 0) {
    throw new Error("Email already exists");
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await connection.query(
    `INSERT INTO users
(
full_name,
email,
phone,
password,
role
)
VALUES (?,?,?,?,?)
`,
    [full_name, email,phone, hashedPassword, role],
  );

  const userId = result.insertId;
  const token = generateToken({
    id: userId,
    role,
  });
  return {
    id: userId,
    full_name,
    email,
    role,
    token,
  };
};

// login service
export const loginService = async (data) => {
  const { email, password } = data;
  const users = await connection.query("SELECT * FROM users WHERE email=?", [
    email,
  ]);
  if (users.length === 0) {
    throw new Error("Invalid email or password");
  }
  const user = users[0];
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error("Invalid email or password");
  }
  const token = generateToken({
    id: user.id,
    role: user.role,
  });
  return {
    id: user.id,
    full_name: user.full_name,
    phone:user.phone,
    role: user.role,
    token,
  };
};
