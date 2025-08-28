const {UsersData} = require('../models/users')
const {tokenData} = require('../models/tokens')
const {Product} = require('../models/products')

const getproduct = async (req, res) => {
    try {
        const userId = req.user.id;

        const userToken = await tokenData.findOne({ userId });
        if (!userToken) {
            return res.status(401).json({ message: 'must be logged in to view products' });
        }

        const products = await Product.find();
        res.status(200).json({ products });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}
const getproductbyId = async (req, res) => {
    try {
        const userId = req.user.id;
        const userToken = await tokenData.findOne({ userId });
        if (!userToken) {
            return res.status(401).json({ message: 'must be logged in to view products' });
        }

        const productId = req.params.id;
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({ product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}
module.exports = { getproduct , getproductbyId }