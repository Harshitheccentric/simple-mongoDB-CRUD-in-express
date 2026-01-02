import express from "express"
import mongoose from "mongoose"
import productRoute from "./routes/product.route.js"

const app = express()
const PORT = 3000


// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: false }))


// Health check
app.get("/", (req, res) => {
    res.send("HELLO BOZO FROM NODE API")
})


// Product Route
app.use("/api/products", productRoute)


// DB Connection
mongoose.connect("mongodb+srv://admin-fate:df05%40backend-db@backend-db.hxmgvcz.mongodb.net/NodeAPI?appName=backend-db").then(() => {
    console.log("Database connection established")
    app.listen(PORT, () => {
        console.log(`Running at http://localhost:${PORT}`)
    })
}).catch(() => {
    console.log("Database connection FAILED!")
})