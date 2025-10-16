import mongoose from "mongoose";

const productsSchema = new mongoose.Schema({
    name: 'string',
    price:'number'
})


const Product = mongoose.model('products', productsSchema);
export default Product;