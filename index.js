import express, { urlencoded } from "express"
import mongoose from "mongoose"
import productModel from "./models/product.model.js"

const app = express()
const PORT = 3000

app.use(express.json())
app.use(express.urlencoded({extended: false}))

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

app.get("/api/product/:id", async (req, res) => {
    const { id } = req.params
    try {
        const product = await productModel.findById(id)
        res.status(200).json(product)
    } catch (error) {
        console.log(error)
        res.status(500).json(error.message)
    }
})

app.put("/api/product/:id", async (req, res) => {
    const { id } = req.params
    try {
        const product = await productModel.findByIdAndUpdate(id, req.body)
        if (!product) {
            return res.status(500).send("SOMETHING WENT WRONG WHILE UPDATING")
        }
        const updatedProduct = await productModel.findById(id)
        res.status(200).json(updatedProduct)
    } catch (error) {
        console.error(error)
        res.status(500).send(error.message)
    }
})


app.delete("/api/product/:id", async (req, res) => {
    const { id } = req.params
    try {
        const product = await productModel.findByIdAndDelete(id) 
        if (!product) {
            return res.status(500).send("SOMETHING WENT WRONG WHILE DELETING")
        }
        res.status(200).json({message: `Deleted successfully:\n ${product}`})
    } catch (error) {
        console.error(error)
        res.status(500).send(error.message)
    }
})