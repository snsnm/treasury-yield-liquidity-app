import express from "express"
import cors from "cors"
import yieldsRouter from "./routes/yields"
import ordersRouter from "./routes/orders"

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/yields", yieldsRouter)
app.use("/api/orders", ordersRouter)

export default app
