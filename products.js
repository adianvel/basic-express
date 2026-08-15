const express = require('express')
const router = express.Router()

router.get('/products', (req, res) => {
    res.json([
        { id: 1, name: 'Laptop', price: 1500},
        { id: 2, name: 'watch', price: 299},
    ])
})

router.get('/special', (req, res) => {
    const specialProduct = {
        name: 'ianshop',
        price: 51
    }
    res.json(specialProduct)
})

router.get('/products/:id', (req, res) =>{
    const id = Number(req.params.id)

    const products = [
        { id: 1, name: 'Laptop', price: 1500},
        { id: 2, name: 'watch', price: 299}
    ]

    const requestedProduct = products.find((product) => product.id === id)
    res.json(requestedProduct)

})

router.post('/', (req, res) => {
    const { name, price } = req.body
    const newProduct = {
        name,
        price
    }
    console.log(newProduct)
    res.json({ message: "new product added", product: newProduct })
})

module.exports = router 