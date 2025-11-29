import mysql from "mysql2/promise";

export async function GET() {
  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "coffeedb"
  });

  const [rows] = await db.query("SELECT * FROM users");
  return Response.json(rows);
}

export async function POST(request) {
  const body = await request.json();
  const { firstName, lastName, email, password } = body;

  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "coffeedb"
  });

  const sql = `
    INSERT INTO users (firstName, lastName, email, password) 
    VALUES (?, ?, ?, ?)
  `;

  await db.query(sql, [firstName, lastName, email, password]);

  return Response.json({ message: "User created!" });
}
