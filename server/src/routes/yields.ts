import { Router } from "express"
import { fetchLatestTreasuryYieldCurve } from "../services/treasuryService"

const router = Router()

router.get("/latest", async (_req, res) => {
  try {
    const curve = await fetchLatestTreasuryYieldCurve()
    res.json(curve)
  } catch (err: any) {
    console.error(err)
    res.status(502).json({ error: err?.message ?? "Failed to fetch yields" })
  }
});

export default router