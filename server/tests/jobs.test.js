jest.mock("../models/Job", () => ({
  find: jest.fn(),
  countDocuments: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
}));
jest.mock("../models/Company", () => ({ findById: jest.fn() }));
jest.mock("../models/User", () => ({ findById: jest.fn() }));
const request = require("supertest"),
  jwt = require("jsonwebtoken"),
  app = require("../app"),
  Job = require("../models/Job"),
  Company = require("../models/Company"),
  User = require("../models/User");
const recruiterId = "507f1f77bcf86cd799439011",
  companyId = "507f1f77bcf86cd799439012";
const auth = () =>
  `Bearer ${jwt.sign({ id: recruiterId }, process.env.JWT_SECRET || "test-secret")}`;
describe("job routes", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
  });
  beforeEach(() => jest.clearAllMocks());
  test("public listing returns paged results without MongoDB", async () => {
    Job.find.mockReturnValue({
      populate() {
        return this;
      },
      sort() {
        return this;
      },
      skip() {
        return this;
      },
      limit: async () => [],
    });
    Job.countDocuments.mockResolvedValue(0);
    const r = await request(app).get("/api/jobs");
    expect(r.status).toBe(200);
    expect(r.body.pagination.total).toBe(0);
  });
  test("featured jobs returns open jobs in frontend response shape", async () => {
    const jobs = [{ id: "j1", status: "open" }];
    Job.find.mockReturnValue({
      populate() {
        return this;
      },
      sort() {
        return this;
      },
      limit: async () => jobs,
    });
    const r = await request(app).get("/api/jobs/featured");
    expect(r.status).toBe(200);
    expect(r.body).toEqual({ success: true, data: jobs });
  });
  test("featured jobs returns an empty array when none are available", async () => {
    Job.find.mockReturnValue({
      populate() {
        return this;
      },
      sort() {
        return this;
      },
      limit: async () => [],
    });
    const r = await request(app).get("/api/jobs/featured");
    expect(r.status).toBe(200);
    expect(r.body.data).toEqual([]);
  });
  test("anonymous job creation is rejected", async () => {
    expect(
      (await request(app).post("/api/jobs").send({ title: "Engineer" })).status,
    ).toBe(401);
  });
  test("invalid id rejection reaches Express error handler", async () => {
    const cast = Object.assign(new Error("Invalid identifier"), {
      name: "CastError",
    });
    Job.findById.mockReturnValue({
      then(_resolve, reject) {
        return Promise.resolve().then(() => reject(cast));
      },
    });
    const r = await request(app).get("/api/jobs/not-an-id");
    expect(r.status).toBe(500);
    expect(r.body).toMatchObject({
      success: false,
      message: "Internal server error",
    });
  });
  test("recruiter can create a job for owned company", async () => {
    User.findById.mockResolvedValue({
      id: recruiterId,
      role: "recruiter",
      isActive: true,
    });
    Company.findById.mockResolvedValue({ owner: recruiterId });
    Job.create.mockImplementation(async (data) => ({ id: "job-1", ...data }));
    const r = await request(app)
      .post("/api/jobs")
      .set("Authorization", auth())
      .send({
        title: "Engineer",
        description: "Build software",
        company: companyId,
      });
    expect(r.status).toBe(201);
    expect(r.body.job.recruiter).toBe(recruiterId);
    expect(Job.create).toHaveBeenCalled();
  });
  test("candidate cannot create recruiter job", async () => {
    User.findById.mockResolvedValue({
      id: recruiterId,
      role: "candidate",
      isActive: true,
    });
    const r = await request(app)
      .post("/api/jobs")
      .set("Authorization", auth())
      .send({ title: "Engineer", description: "Build", company: companyId });
    expect(r.status).toBe(403);
  });
  test("job validation rejects missing required fields", async () => {
    User.findById.mockResolvedValue({
      id: recruiterId,
      role: "recruiter",
      isActive: true,
    });
    const r = await request(app)
      .post("/api/jobs")
      .set("Authorization", auth())
      .send({ title: "Engineer" });
    expect(r.status).toBe(400);
  });
});
