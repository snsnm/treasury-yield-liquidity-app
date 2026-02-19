import { Router } from "express"
import { submitOrder, getOrders } from "../services/ordersService"

const router = Router()

router.get("/", async (_req, res) => {
  try {
    const listOfOrders = await getOrders();
    res.json(listOfOrders)
  } catch (err: any) {
    console.error(err)
    res.status(502).json({ error: err?.message ?? "Failed to fetch list of orders" })
  }
});

router.post("/", async (req, res) => {
  try {
    console.log("req.body:", req.body);
    const order = await submitOrder(req.body)
    res.json(order)
  } catch (err: any) {
    console.error(err)
    res.status(502).json({ error: err?.message ?? "Failed to submit order" })
  }
});
export default router