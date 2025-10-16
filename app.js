import express from 'express';
import session from 'express-session'
import { connectDB } from './utils/db.js';
import router from './Routes/routes.js';
import MongoStore from 'connect-mongo';
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


await connectDB()

app.use(session({
    secret: 'mysecret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: "mongodb://localhost:27017/Thrifts",
        collectionName:'sessions'
    }),
    cookie: { //secure:false
        maxAge: 1000 * 60 * 60
    }
}));

// app.use((req, res, next) => {
//     console.log(req.session); next()
// })


app.use('/', router)

app.listen(3000, () => {
    console.log('running');

})



