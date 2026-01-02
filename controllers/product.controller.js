import productModel from "../models/product.model.js"


export async function getProducts(req, res) {
    try {
        const products = await productModel.find({})
        res.status(200).json(products)
    } catch (error) {
        console.log(error)
        res.status(500).json(error.message)
    }
}


export async function createProduct(req, res) {
    try {
        const product = await productModel.create(req.body)
        res.status(200).json(product)
    }
    catch (e) {
        console.error(e)
        res.status(500).json({ message: e.message })
    }
}


export async function getProduct(req, res) {
    const { id } = req.params
    try {
        const product = await productModel.findById(id)
        res.status(200).json(product)
    } catch (error) {
        console.log(error)
        res.status(500).json(error.message)
    }
}


export async function updateProduct(req, res) {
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
}


export async function deleteProduct(req, res) {
    const { id } = req.params
    try {
        const product = await productModel.findByIdAndDelete(id)
        if (!product) {
            return res.status(500).send("SOMETHING WENT WRONG WHILE DELETING")
        }
        res.status(200).json({ message: `Deleted successfully:\n ${product}` })
    } catch (error) {
        console.error(error)
        res.status(500).send(error.message)
    }
}