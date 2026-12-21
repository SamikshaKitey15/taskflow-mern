import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import { jest } from "@jest/globals";
import { createApp } from "../src/app.js";
import { connectDatabase, disconnectDatabase } from "../src/config/db.js";

jest.setTimeout(180000);

let mongo;
const app = createApp();

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await connectDatabase(mongo.getUri());
});

afterEach(async () => {
  await mongoose.connection.collection("tasks").deleteMany({});
});

afterAll(async () => {
  await disconnectDatabase();
  if (mongo) await mongo.stop();
});

describe("Task API", () => {
  test("returns a healthy service response", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("creates a valid task", async () => {
    const response = await request(app).post("/api/tasks").send({
      title: "Prepare assessment demo",
      priority: "High",
      status: "Todo"
    });

    expect(response.status).toBe(201);
    expect(response.body.data.title).toBe("Prepare assessment demo");
  });

  test("rejects a task with a short title", async () => {
    const response = await request(app).post("/api/tasks").send({ title: "Hi" });
    expect(response.status).toBe(400);
    expect(response.body.errors.title).toBeDefined();
  });

  test("filters tasks by status and search term", async () => {
    await request(app).post("/api/tasks").send({ title: "Write README", status: "Completed" });
    await request(app).post("/api/tasks").send({ title: "Build dashboard", status: "Todo" });

    const response = await request(app).get("/api/tasks?status=Todo&search=dashboard");
    expect(response.status).toBe(200);
    expect(response.body.count).toBe(1);
    expect(response.body.data[0].title).toBe("Build dashboard");
  });

  test("updates and deletes a task", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Ship MVP" });
    const id = created.body.data._id;

    const updated = await request(app).patch(`/api/tasks/${id}`).send({
      status: "Completed",
      priority: "High"
    });
    expect(updated.status).toBe(200);
    expect(updated.body.data.status).toBe("Completed");
    expect(updated.body.data.priority).toBe("High");

    const deleted = await request(app).delete(`/api/tasks/${id}`);
    expect(deleted.status).toBe(200);
    expect(deleted.body.data._id).toBe(id);
  });

  test("returns 404 when deleting a task that was already deleted", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Remove stale task" });
    const id = created.body.data._id;

    const deleted = await request(app).delete(`/api/tasks/${id}`);
    expect(deleted.status).toBe(200);
    expect(deleted.body.data._id).toBe(id);

    const repeatedDelete = await request(app).delete(`/api/tasks/${id}`);
    expect(repeatedDelete.status).toBe(404);
    expect(repeatedDelete.body.message).toBe("Task not found");
  });

  test("returns 404 when updating a missing task", async () => {
    const id = new mongoose.Types.ObjectId().toString();
    const response = await request(app).patch(`/api/tasks/${id}`).send({ status: "Completed" });
    expect(response.status).toBe(404);
  });
});
