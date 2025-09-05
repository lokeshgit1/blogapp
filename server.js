const express = require('express');
const cors = require('cors');
const morgan = require('morgan')
const colors = require('colors')
// YOU CAN WRITE THIS WAY TO FOR CONFIG
//const dotenv = require('dotenv').config();

const dotenv = require('dotenv');
const connectDB = require('./config/db');

//env config
dotenv.config();

//routes
const userRoutes = require('./routes/userRoutes');
const blogRoutes = require('./routes/blogRoutes')

//connection db
connectDB();

// rest object 
const app = express();

//middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());


//routes
app.use('/api/v1/user',userRoutes)
app.use('/api/v1/blog',blogRoutes)

//port
const PORT = process.env.PORT || 8080;

//listen
app.listen(PORT, () => {
    console.log(`server Running on ${process.env.DEV_MODE} mode port ${PORT}`.bgCyan.white);
});



