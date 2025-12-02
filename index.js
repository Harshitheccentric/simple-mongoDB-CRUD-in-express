import express from "express"
import mongoose from "mongoose"
import productModel from "./models/product.model.js"

const app = express()
const PORT = 3000

app.use(express.json())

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

app.post("/api/products", async (req, res) => {
    try {
        const product = await productModel.create(req.body)
        res.status(200).json(product)
    }
    catch (e){
        console.error(e)
        res.status(500).json({message: e.message})
    }
})

app.get("/api/products", async (req, res) => {
    try {
        const products = await productModel.find({})
        res.status(200).json(products)
    } catch (error) {
        console.log(error)
        res.status(500).json(error.message)
    }
})