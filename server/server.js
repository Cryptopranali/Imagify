import express from "express"
import 'dotenv/config'
import cors from "cors"

import connectDB from "./config/mongodb.js"

const PORT = process.env.PORT || 5000

const app = express()

app.use(cors())
app.use(express.json())
await connectDB()

app.get("/", (req, res) => {
  res.send("Server is running")
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})