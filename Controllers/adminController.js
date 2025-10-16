import Product from "../Models/productsSchema.js";
import Category from "../Models/categorySchema.js";


// add product  POST
export async function addProducts(req, res) {

    try {
     
        const { name, price } = req.body;
        if (!name||!price) {
            return res.status(401).json({msg:"invalid"})
            
        }

        const newProduct=await Product.create({name,price})

        res.status(201).json ({msg:'added'})
        
    }
    catch (error) {
        console.log(error);
        
    }
   
}


// Get products GET
export async function getProducts(req,res) {
    try {
        const list = await Product.find();
        return res.status(200).json({ msg: 'ok', list: list });
    } catch (error) {
        console.log(error);
        
    }
}

//edit products PUT

export async function updateProducts(req,res) {
    try {
        const p = await Product.findByIdAndUpdate(req.params.id, req.body);
        return res.status(200).json({
            mesg: 'updTed',
            updated: p
        })
    } catch (error) {
        console.log(error);
        
    }
}

//delete product DELETE
export async function deleteProduct(req,res) {
    try {
        const p = await Product.findByIdAndDelete(req.params.id);
        return res.status(200).json({
            deleted:p
        })
    } catch (error) {
        console.log(error);
        
    }
}



//categories

//create  category
export async function createCategory(req,res) {
    try {
        const name = req.body;
        const newCategory = await Category.create(name);

        return res.status(200).json({added:newCategory})
    } catch (error) {
        console.log(error);
        
    }
}

//get categories GET
export async function getCategories(req,res) {
    try {
        const c = await Category.find();
        return res.status(200).json({
            categories:c
        })
    } catch (error) {
        console.log(error);
        
    }
} 

//update categories PUT
export async function updateCategory(req,res) {
    try {
        const c = await Category.findByIdAndUpdate(req.params.id, req.body);
        return res.status(200).json({
            updated:c
        })
    } catch (error) {
        console.log(error);
        
    }
}

//delete category DELETE
export async function deleteCategory(req,res) {
    try {
        const c = await Category.findByIdAndDelete(req.params.id);
        return res.status(200).json({
            deleted:c
        })
    } catch (error) {
        
    }
}