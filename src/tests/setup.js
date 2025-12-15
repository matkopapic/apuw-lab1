const supertest = require("supertest");
const app = require("../server");

module.exports = {
    request: supertest(app),
    agent: () => supertest.agent(app)
};