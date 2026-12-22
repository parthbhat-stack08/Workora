jest.mock("../models/User", () => ({
  create: jest.fn(),
  findOne: jest.fn(),
  findById: jest.fn(),
}));
jest.mock("../services/emailService", () => ({ sendPasswordReset: jest.fn() }));
const request = require("supertest"),
  app = require("../app"),
  User = require("../models/User");
describe("authentication routes", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
  });
  beforeEach(() => jest.clearAllMocks());
  test("registration rejects invalid input", async () => {
    const r = await request(app)
      .post("/api/auth/register")
      .send({ name: "", email: "bad", password: "x" });
    expect(r.status).toBe(400);
    expect(User.create).not.toHaveBeenCalled();
  });
  test("login rejects missing credentials", async () => {
    expect(
      (await request(app).post("/api/auth/login").send({ email: "x" })).status,
    ).toBe(400);
  });
  test("current user requires authentication", async () => {
    expect((await request(app).get("/api/auth/me")).status).toBe(401);
  });
  test("registers user and returns auth cookie", async () => {
    User.create.mockImplementation(async (data) => ({
      id: "u1",
      name: data.name,
      email: data.email,
      role: "candidate",
    }));
    const r = await request(app)
      .post("/api/auth/register")
      .send({ name: "A User", email: "a@example.com", password: "secret123" });
    expect(r.status).toBe(201);
    expect(r.body.user).toMatchObject({ id: "u1", role: "candidate" });
    expect(r.headers["set-cookie"][0]).toContain("workora_token=");
    expect(User.create).toHaveBeenCalledWith(
      expect.objectContaining({ email: "a@example.com" }),
    );
  });
  test("logs in with valid credentials", async () => {
    const user = {
      id: "u1",
      name: "A User",
      email: "a@example.com",
      role: "candidate",
      isActive: true,
      comparePassword: jest.fn().mockResolvedValue(true),
    };
    User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(user) });
    const r = await request(app)
      .post("/api/auth/login")
      .send({ email: "a@example.com", password: "secret123" });
    expect(r.status).toBe(200);
    expect(r.body.user.id).toBe("u1");
    expect(user.comparePassword).toHaveBeenCalledWith("secret123");
  });
  test("rejects invalid credentials", async () => {
    User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(null) });
    const r = await request(app)
      .post("/api/auth/login")
      .send({ email: "a@example.com", password: "wrongpass" });
    expect(r.status).toBe(401);
  });
});
