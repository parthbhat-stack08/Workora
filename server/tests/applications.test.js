jest.mock("../models/Application", () => ({
  create: jest.fn(),
  findById: jest.fn(),
  findOne: jest.fn(),
  find: jest.fn(),
  countDocuments: jest.fn(),
}));
jest.mock("../models/Job", () => ({ findById: jest.fn() }));
jest.mock("../models/SavedJob", () => ({
  create: jest.fn(),
  find: jest.fn(),
  deleteOne: jest.fn(),
}));
jest.mock("../models/User", () => ({ findById: jest.fn() }));
const request = require("supertest"),
  jwt = require("jsonwebtoken"),
  app = require("../app"),
  Application = require("../models/Application"),
  Job = require("../models/Job"),
  User = require("../models/User");
const cand = "507f1f77bcf86cd799439011",
  rec = "507f1f77bcf86cd799439013",
  jid = "507f1f77bcf86cd799439012",
  aid = "507f1f77bcf86cd799439014";
const token = (id) =>
  `Bearer ${jwt.sign({ id }, process.env.JWT_SECRET || "test-secret")}`;
describe("application routes", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
  });
  beforeEach(() => jest.clearAllMocks());
  test("anonymous submission is rejected", async () => {
    expect(
      (
        await request(app)
          .post(`/api/applications/${jid}`)
          .send({ coverLetter: "Hello" })
      ).status,
    ).toBe(401);
  });
  test("application listing requires authentication", async () => {
    expect((await request(app).get("/api/applications/my")).status).toBe(401);
  });
  test("admin reports require authentication", async () => {
    expect((await request(app).get("/api/admin/reports")).status).toBe(401);
  });
  test("candidate submits application to an open job", async () => {
    User.findById.mockResolvedValue({
      id: cand,
      role: "candidate",
      isActive: true,
    });
    Job.findById.mockResolvedValue({ id: jid, status: "open" });
    Application.create.mockImplementation(async (data) => ({
      id: aid,
      ...data,
    }));
    const r = await request(app)
      .post(`/api/applications/${jid}`)
      .set("Authorization", token(cand))
      .send({ coverLetter: "Please consider me" });
    expect(r.status).toBe(201);
    expect(r.body.application).toMatchObject({ job: jid, candidate: cand });
    expect(Application.create).toHaveBeenCalled();
  });
  test("forged ownership IDs cannot override authenticated candidate or route job", async () => {
    User.findById.mockResolvedValue({
      id: cand,
      role: "candidate",
      isActive: true,
    });
    Job.findById.mockResolvedValue({ id: jid, status: "open" });
    Application.create.mockImplementation(async (data) => ({
      id: aid,
      ...data,
    }));
    const forgedJob = "507f1f77bcf86cd799439099",
      forgedCandidate = "507f1f77bcf86cd799439098";
    const r = await request(app)
      .post(`/api/applications/${jid}`)
      .set("Authorization", token(cand))
      .send({
        job: forgedJob,
        candidate: forgedCandidate,
        coverLetter: "Valid letter",
        resume: "resume.pdf",
        status: "accepted",
      });
    expect(r.status).toBe(201);
    expect(Application.create).toHaveBeenCalledWith({
      job: jid,
      candidate: cand,
      coverLetter: "Valid letter",
      resume: "resume.pdf",
    });
    expect(r.body.application).toMatchObject({ job: jid, candidate: cand });
    expect(r.body.application.status).not.toBe("accepted");
  });
  test.each([
    { job: null, candidate: { id: cand } },
    { job: { recruiter: rec }, candidate: null },
  ])(
    "application details return 404 when a populated reference is missing",
    async (refs) => {
      User.findById.mockResolvedValue({
        id: cand,
        role: "candidate",
        isActive: true,
      });
      Application.findById.mockReturnValue({
        populate: jest.fn().mockResolvedValue({ id: aid, ...refs }),
      });
      const r = await request(app)
        .get(`/api/applications/${aid}`)
        .set("Authorization", token(cand));
      expect(r.status).toBe(404);
      expect(r.body.message).toMatch(/related user or job/i);
    },
  );
  test("recruiter updates application status for own job", async () => {
    User.findById.mockResolvedValue({
      id: rec,
      role: "recruiter",
      isActive: true,
    });
    const application = {
      status: "pending",
      job: { recruiter: rec },
      save: jest.fn().mockResolvedValue(true),
    };
    Application.findById.mockReturnValue({
      populate: jest.fn().mockResolvedValue(application),
    });
    const r = await request(app)
      .patch(`/api/applications/${aid}/status`)
      .set("Authorization", token(rec))
      .send({ status: "reviewing" });
    expect(r.status).toBe(200);
    expect(application.status).toBe("reviewing");
    expect(application.save).toHaveBeenCalled();
  });
  test("another recruiter cannot update status", async () => {
    User.findById.mockResolvedValue({
      id: rec,
      role: "recruiter",
      isActive: true,
    });
    Application.findById.mockReturnValue({
      populate: jest
        .fn()
        .mockResolvedValue({
          job: { recruiter: "507f1f77bcf86cd799439015" },
          status: "pending",
          save: jest.fn(),
        }),
    });
    const r = await request(app)
      .patch(`/api/applications/${aid}/status`)
      .set("Authorization", token(rec))
      .send({ status: "accepted" });
    expect(r.status).toBe(403);
  });
  test("rejects invalid application status", async () => {
    User.findById.mockResolvedValue({
      id: rec,
      role: "recruiter",
      isActive: true,
    });
    Application.findById.mockReturnValue({
      populate: jest
        .fn()
        .mockResolvedValue({
          job: { recruiter: rec },
          status: "pending",
          save: jest.fn(),
        }),
    });
    const r = await request(app)
      .patch(`/api/applications/${aid}/status`)
      .set("Authorization", token(rec))
      .send({ status: "nonsense" });
    expect(r.status).toBe(400);
  });
});
