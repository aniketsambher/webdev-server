// Loads Kambaz/Database/*.json into any collection that is still empty.
// Same result as importing the files in Compass (§6.1.4); existing data is left alone.
// Run with: npm run seed
import "dotenv/config";
import mongoose from "mongoose";
import db from "./Kambaz/Database";
import UserModel from "./Kambaz/Users/model";
import CourseModel from "./Kambaz/Courses/model";
import ModuleModel from "./Kambaz/Modules/model";
import AssignmentModel from "./Kambaz/Assignments/model";
import EnrollmentModel from "./Kambaz/Enrollments/model";
import TodoModel from "./Lab6/model";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";

const todos = [
  { _id: "1", title: "Learn MongoDB", completed: false, description: "Install Compass and create the kambaz database" },
  { _id: "2", title: "Write a Mongoose schema", completed: true, description: "Describe the users collection" },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const collections: { name: string; model: mongoose.Model<any>; documents: object[] }[] = [
  { name: "users", model: UserModel, documents: db.users },
  { name: "courses", model: CourseModel, documents: db.courses },
  { name: "modules", model: ModuleModel, documents: db.modules },
  { name: "assignments", model: AssignmentModel, documents: db.assignments },
  { name: "enrollments", model: EnrollmentModel, documents: db.enrollments },
  { name: "todos", model: TodoModel, documents: todos },
];

await mongoose.connect(CONNECTION_STRING);
console.log(`Connected to ${mongoose.connection.name}`);
for (const { name, model, documents } of collections) {
  const count = await model.countDocuments();
  if (count > 0) {
    console.log(`${name}: already has ${count} documents, skipped`);
    continue;
  }
  await model.insertMany(documents);
  console.log(`${name}: inserted ${documents.length} documents`);
}
await mongoose.disconnect();
