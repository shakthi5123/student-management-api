import express from "express"
import studentRoutes from "./routes/studentRoutes.js"
import errorHandler from "./middleware/errorHandler.js"

const app = express()
const port = 3000

app.use(express.json())
app.use("/api/students", studentRoutes)

// Global Error Handler
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
})
