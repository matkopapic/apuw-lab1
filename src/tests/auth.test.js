const request = require("./setup");
require("jest");

let agent;

beforeAll(() => {
    agent = request.agent(); // keeps session cookies
});

describe("Auth routes", () => {

    test("GET /api/me (not authenticated)", async () => {
        const res = await agent.get("/api/me");

        expect(res.statusCode).toBe(401);
    });

    test("POST /api/signup", async () => {
        const res = await agent
            .post("/api/signup")
            .send({ email: "test@test.com", password: "password" });

        expect(res.statusCode).toBe(200);
        expect(res.body.email).toBe("test@test.com");
    });

    test("POST /api/login", async () => {
        const res = await agent
            .post("/api/login")
            .send({ email: "test@test.com", password: "password" });

        expect(res.statusCode).toBe(200);
        expect(res.body.email).toBe("test@test.com");
    });

    test("GET /api/me (authenticated)", async () => {
        const res = await agent.get("/api/me");

        expect(res.statusCode).toBe(200);
        expect(res.body.email).toBe("test@test.com");
    });

    test("POST /api/logout", async () => {
        const res = await agent.post("/api/logout");

        expect(res.statusCode).toBe(200);
    });

});