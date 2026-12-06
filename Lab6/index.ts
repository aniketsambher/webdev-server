import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import model from "./model";

const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export default function Lab6(app) {
  // §6.2.2: report whether Mongoose is connected and the connection string is set
  const status = (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    const readyState = mongoose.connection.readyState;
    res.json({
      mongo: readyState === 1,
      database: configured
        ? mongoose.connection.name || "kambaz"
        : "not configured",
      state: STATES[readyState] ?? "unknown",
      ...(configured ? {} : { note: "DATABASE_CONNECTION_STRING is not set." }),
    });
  };
  // §6.2.5: CRUD on a small todos collection
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    const filter = completed === undefined ? {} : { completed: completed === "true" };
    res.json(await model.find(filter));
  };
  const findTodoById = async (req, res) => {
    const todo = await model.findById(req.params.id);
    if (!todo) {
      res.status(404).json({ message: `Unable to find Todo with ID ${req.params.id}` });
      return;
    }
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const todo = await model.create({ completed: false, ...req.body, _id: uuidv4() });
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    const { id } = req.params;
    const { _id, ...updates } = req.body;
    void _id;
    const result = await model.updateOne({ _id: id }, { $set: updates });
    if (result.matchedCount === 0) {
      res.status(404).json({ message: `Unable to update Todo with ID ${id}` });
      return;
    }
    res.json(await model.findById(id));
  };
  const deleteTodo = async (req, res) => {
    const { id } = req.params;
    const result = await model.deleteOne({ _id: id });
    if (result.deletedCount === 0) {
      res.status(404).json({ message: `Unable to delete Todo with ID ${id}` });
      return;
    }
    res.json(result);
  };
  app.get("/lab6/status", status);
  app.get("/lab6/todos", findTodos);
  app.post("/lab6/todos", createTodo);
  app.get("/lab6/todos/:id", findTodoById);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}
