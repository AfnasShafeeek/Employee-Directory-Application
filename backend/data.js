const { connectToDb, getDb } = require("./db");

async function seed() {
  await connectToDb();
  const db = getDb();
  await db.collection("employees").insertMany([
    { name: "John", position: "Developer", department: "IT", salary: 50000 },
    { name: "Sara", position: "Designer", department: "Design", salary: 45000 },
    { name: "Mike", position: "Manager", department: "HR", salary: 60000 },
    { name: "Nina", position: "Intern", department: "IT", salary: 20000 },
    { name: "Arun", position: "Lead", department: "Design", salary: 70000 },
  ]);
  console.log("Seeded data");
}

seed();
