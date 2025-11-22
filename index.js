import express from "express"
import mongoose from "mongoose"

const app = express()
const PORT = 3000

mongoose.connect("mongodb+srv://admin-fate:df05%40backend-db@backend-db.hxmgvcz.mongodb.net/NodeAPI?appName=backend-db").then(() => {
    console.log("Database connection established")
    app.listen(PORT, () => {
        console.log(`Running at http://localhost:${PORT}`)
    })
}).catch(() => {
    console.log("Database connection FAILED!")
})


app.get("/", (req, res) => {
    res.send("HELLO BOZO FROM NODE API")
})