import request from "supertest"
import app from "../app"

describe("Orders API", () => {
  it("POST /api/orders creates an order", async () => {
    const res = await request(app)
      .post("/api/orders")
      .send({ term: "1Y", amount: 50000 })
      .expect(200)

    expect(res.body).toHaveProperty("id")
    expect(res.body.term).toBe("1Y")
    expect(res.body.amount).toBe(50000)
    expect(res.body).toHaveProperty("createdAt")
  })

  it("GET /api/orders returns list including created orders", async () => {
    await request(app)
      .post("/api/orders")
      .send({ term: "2Y", amount: 20000 })
      .expect(200)

    const res = await request(app)
      .get("/api/orders")
      .expect(200)

    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.length).toEqual(2) // becaese the in-memory orders persist across tests

    // check shape of the first order item
    expect(res.body[0]).toHaveProperty("id")
    expect(res.body[0]).toHaveProperty("term")
    expect(res.body[0]).toHaveProperty("amount")
    expect(res.body[0]).toHaveProperty("createdAt")
  })
})
