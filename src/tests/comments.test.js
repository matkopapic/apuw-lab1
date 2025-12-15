const request = require("./setup");

let agent;
let postId;
let commentId;

beforeAll(async () => {
    agent = request.agent();

    await agent.post("/api/signup").send({
        email: "comments@test.com",
        password: "password"
    });

    const postRes = await agent
        .post("/api/posts")
        .send({ title: "Post", content: "Content" });

    postId = postRes.body.id;
});

describe("Comments routes", () => {

    test("POST /api/posts/:id/comments", async () => {
        const res = await agent
            .post(`/api/posts/${postId}/comments`)
            .send({ content: "Nice post!" });

        expect(res.statusCode).toBe(200);
        expect(res.body.content).toBe("Nice post!");

        commentId = res.body.id;
    });

    test("GET /api/posts/:id/comments", async () => {
        const res = await agent.get(`/api/posts/${postId}/comments`);

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    test("PUT /api/comments/:id", async () => {
        const newContent = "Updated comment"
        const res = await agent
            .put(`/api/comments/${commentId}`)
            .send({ content: newContent });

        const result = await agent.get(`/api/posts/${postId}/comments`);
        const updatedComment = result.body.find((comment) => comment.id === commentId);
        expect(updatedComment.content).toBe(newContent);
        expect(res.statusCode).toBe(200);
    });

    test("DELETE /api/comments/:id", async () => {
        const res = await agent.delete(`/api/comments/${commentId}`);

        expect(res.statusCode).toBe(200);
    });

});
