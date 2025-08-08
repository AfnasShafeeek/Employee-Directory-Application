const { ObjectId } = require("mongodb");
const { getDb } = require("./db");

const resolvers = {
  Query: {
    getAllEmployees: async () => {
      const db = getDb();
      return await db.collection("employees").find().toArray();
    },
    getEmployeeDetails: async (_, { id }) => {
      const db = getDb();
      return await db.collection("employees").findOne({ _id: new ObjectId(id) });
    },
    getEmployeesByDepartment: async (_, { department }) => {
      const db = getDb();
      return await db.collection("employees").find({ department }).toArray();
    },
  },
  Mutation: {
    addEmployee: async (_, { name, position, department, salary }) => {
      const db = getDb();
      const newEmp = { name, position, department, salary };
      const result = await db.collection("employees").insertOne(newEmp);
      return { id: result.insertedId, ...newEmp };
    },
  },
};

module.exports = resolvers;
