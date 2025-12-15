const request = require("./setup");

let agent;
let postId;

beforeAll(async () => {
    agent = request.agent();

    await agent.post("/api/signup").send({
        email: "posts@test.com",
        password: "password"
    });
});

describe("Posts routes", () => {

    test("POST /api/posts", async () => {
        const res = await agent
            .post("/api/posts")
            .send({ title: "Post title", content: "Post content" });

        expect(res.statusCode).toBe(200);
        expect(res.body.title).toBe("Post title");

        postId = res.body.id;
    });

    test("GET /api/posts", async () => {
        const res = await agent.get("/api/posts");

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    test("PUT /api/posts/:id", async () => {
        const newTitle = "Updated";
        const newContent = "Updated content";
        const res = await agent
            .put(`/api/posts/${postId}`)
            .send({ title: newTitle, content: newContent });

        const result = await agent.get(`/api/posts`);
        const updatedPost = result.body.find((post) => post.id === postId);

        expect(updatedPost.title).toBe(newTitle);
        expect(updatedPost.content).toBe(newContent);

        expect(res.statusCode).toBe(200);
    });

    test("DELETE /api/posts/:id", async () => {
        const res = await agent.delete(`/api/posts/${postId}`);

        const result = await agent.get(`/api/posts`);
        expect(res.statusCode).toBe(200);
        expect(result.body.length).toBe(0);
    });

});
