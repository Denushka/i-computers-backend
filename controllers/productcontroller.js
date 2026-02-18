import Product from "../models/product.js";
import { isAdmin } from "./usercontroller.js";

export async function createProduct(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message : "Access denied. Admins only"
        })
        return
    }
    try{
        const existingProduct = await Product.findOne({
            productId : req.body.productId
        })
        if(existingProduct != null){
            res.status(400).json({
                message : "Product with this ProductId already exists"
            })
            return
        }
        const newProduct = new Product({
            productId : req.body.productId,
            name : req.body.name,
            altNames : req.body.altNames,
            price : req.body.price,
            labelledPrice : req.body.labelledPrice,
            description : req.body.description,
            Image : req.body.Image,
            brand : req.body.brand,
            modle : req.body.modle,
            category : req.body.category,
            stock : req.body.stock
        })
        await newProduct.save()
        res.status(201).json({
            message : "product create successfully"
        })
    }catch(error){
        res.status(500).json({
            message : "Error creating product"
        })
    }
}

export async function getAllProduct(req,res){
    try{
        if(isAdmin(req)){
            const products = await Product.find()
            res.json(products)
        }else{
            const products = await Product.find({
                isAvailble : true
            })
            res.json(products)
        }
    }catch(error){
        res.status(500).json({
            message : "Error fetching products"
        })
    }
}

export async function deleteProduct(req,res) {
    if(!isAdmin(req)){
        res.status(403).json({
            message: "Access denied. Admings only"
        })
        return
    }
    try{
        await Product.deleteOne({
            productId : req.params.productId
        })

    }catch(error){
        res.status(500).json({
            message: "Error deleting product"
        })
    }
    
}

export async function updateProduct(req,res) {
    if(!isAdmin(req)){
        res.status(403).json({
            message : "Access denied. Admins only"
        })
        return
    }
    try{
        await Product.updateOne({
            productId : req.params.productId
        },{
            name : req.body.name,
            altNames : req.body.altNames,
            price : req.body.price,
            labelledPrice : req.body.labelledPrice,
            description : req.body.description,
            Images : req.body.Images,
            modle : req.body.modle,
            category : req.body.category,
            stock : req.body.stock,
            isAvailble : req.body.isAvailble,
        }
    )
    res.json({
        message : "Product updated Successfully"
    })
    }catch(error){
        res.status(500).json({
            message : "Error updating product"
        })
    }
}
export async function getProductById(req,res) {
    try{
        const product = await Product.findOne({
            productId : req.params.productId
        })
        if(product == null){
            res.status(404).json({
                message : "Product not found"
            })
        }else{
            if(product.isAvailble){
                res.json(product)
            }else{
                if(isAdmin(req)){
                    res.json(product)
                }else{
                    res.status(403).json({
                        message : "Access denied."
                    })
                }
            }

        }

    }catch(error){
        res.status(500).json({
            message : "Error fetching product"
        })

    }
    
}
 