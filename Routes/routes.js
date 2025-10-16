import express from "express";
import { register } from "../Controllers/userController.js";
import { adminAuth } from "../Middleware/adminAuth.js";
import {userAuth} from '../Middleware/userAuth.js'
import *as usercontroller from '../Controllers/userController.js';
import * as admincontroller from '../Controllers/adminController.js'
const router = express.Router();

router.post('/register', register);
router.post('/login',  usercontroller.login);
router.post('/admin/login', usercontroller.login);

router.post('/admin/products', adminAuth, admincontroller.addProducts);
router.get('/admin/products', adminAuth, admincontroller.getProducts);
router.put('/admin/products/:id', adminAuth, admincontroller.updateProducts);
router.delete('/admin/products/:id',adminAuth,admincontroller.deleteProduct)

router.post('/admin/categories', adminAuth, admincontroller.createCategory);
router.get('/admin/categories', adminAuth, admincontroller.getCategories);
router.put('/admin/categories/:id', adminAuth, admincontroller.updateCategory);
router.delete('/admin/categories/:id', adminAuth, admincontroller.deleteCategory);

router.post('/cart', userAuth, usercontroller.addItemToCart);
router.get('/cart', userAuth, usercontroller.getUserCart);
router.put('/cart/:id', userAuth, usercontroller.updateCart);
router.delete('/cart/:id', userAuth, usercontroller.deleteCartItem);

router.post('/orders', userAuth, usercontroller.createOrder);
router.get('/oders', userAuth, usercontroller.getUserCart);
router.delete('/order',userAuth,usercontroller.cancelOrder)
export default router;