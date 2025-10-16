import User from '../Models/userSchema.js';
// import { hashpassword } from '../Middleware/adminAuth.js';
// import { verifypassword } from '../Middleware/adminAuth.js';
// import { hashedpassword } from '../Middleware/userAuth.js';
// import { verifypassword } from '../Middleware/userAuth.js';
import * as adminhelper from '../Middleware/adminAuth.js';
import * as userhelper from '../Middleware/userAuth.js'
import Cart from '../Models/cartSchema.js';
import Order from '../Models/orderSchema.js';



export async function register(req, res) {
    try {
        const { name,email, password ,role} = req.body;
        if (!name||!email || !password) {
            return res.status(400).json({msg:'error'})
        }

        const hash = await adminhelper.hashpassword(password);
        const user = new User({ name, email, password:hash, role });
        console.log(user);
        
        await user.save();

        //create session 

        req.session.user = user._id;
        req.session.role = user.role;

        return res.status(201).json({
            msg: 'registerd'
        })
    }
    catch (error) {
        console.log(error);

    }

}

export async function login(req,res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(401).json({msg:'missing error'})
        }

        //find for user in databaase with email
        const user = await User.findOne({ email});

        if (!user) {
            return res.status(401).json({msg:' user invlaid'})
        }
        //   console.log(password,user.password);
        const ok = await adminhelper.verifypassword(password,user.password);
        if (!ok) { 
            return res.status(401).json({msg:'password invalid'})
        }

        //if login sucess create a session
        req.session.user = user.email;
        req.session.role = user.role;

        console.log(req.session);
        

        //after session creation respond 
        return res.send({msg:'logged in'})

    } catch (error) {
        return console.log(error);   
    }
}

export async function logout(req, res) {
    req.session.destroy();
    res.json({msg:'logout'})
    
}


//admin dashboard 
export async function adminDashboard(req,res) {
    return res.json({
        msg: 'welcom admin'
    });
}
//cart
export async function addItemToCart(req,res) {
    try {
        const userId = req.session.user._id;
        const { productId, quantity } = req.body;

        let cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = new Cart({ userId, items: [{ productId, quantity }] });

        } else {
            const itemIindex = cart.items.findIndex(
                (item) => item.productId.toString() === productId
            );

            if (itemIindex > -1) {
                cart.items[itemIindex].quantity += quantity;
            }
            else {
                cart.items.push({ productId, quantity });
            }
        }
        await cart.save();
        res.status(200).json({msg:'added to cart',cart})
    } catch (error) {
        console.log(error);
    }
}

//user cart GET
export async function getUserCart(req,res) {
    try {
        const userId = req.session.user._id;
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        res.status(500).json(cart);
    } catch (error) {
        return res.status(401).json({
           msg:error
       })
    }
}

//update cart PUT
export async function updateCart(req,res) {
    try {
        const userId = req.session.user._id;
        const { productId, quantity } = req.params.id;

        const cart = await Cart.findOne({ userId });
        const item = cart.items.find(
            (i)=>i.productId.toString()===productId
        )

        if (item) {
            item.quantity = quantity;
            await cart.save(); 
            res.status(200).json({msg:'updated'})
        }
        else {
            res.status(404).json({msg:'not found'})
        }
    } catch (error) {
        console.log(error);
        
    }
}

//delete item Delete
export async function deleteCartItem(req,res) {
    try {
        const userId = req.session.user._id;
        const { productId } = req.params.id;

        let cart = await Cart.findOne({ userId });
        cart.items = cart.items.filter(
            (item)=>item.productId.toString()!= productId
        )
        await cart.save();
        res.status(200).json({ message: "Item removed", cart });

    } catch (error) {
            res.status(500).json({ error: error.message });

    }
}
 

export async function createOrder(req,res) {
    try {
        const userId = req.session.user._id;
        
        const { paymentMethod } = req.body;

        const cartfound = await Cart.findOne({ userId });
        if (!cartfound || cartfound.length == 0) {
            res.status(404).json('user have no cart')
        }

        const neworder = await Order.create({
            userId: userId,
            items: cartfound.items,
            totalAmount: cartfound.totalAmount,
            
        })

        await neworder.save();


        res.status(200).json({ msg:"odered", details:neworder });

    } catch (error) {
        console.log(error);
        
    }
}

//get all orders GET
export async function getUserOrders(req,res) {
    try {
        const userId = req.session.user._id;
        const orders=await Order.find({userId}).populate('items.productId')
        res.status(200).json(orders);
    } catch (error) {
        console.log(error);
        
    }
}

//delete order Deleete

export async function cancelOrder(req,res) {
    try {
        const { orderId } = req.params.id;
        const userid = req.session.user._id;
        const order = await Order.findOne({ _id: orderId, user: userid })
        if (!order) {
            res.status(404).json({ message: "order not found" });
        }

        res.status(200).json({msg:'cancelled'})
    } catch (error) {
        console.log(error);
    }
}



