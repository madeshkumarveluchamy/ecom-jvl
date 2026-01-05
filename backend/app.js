const express = require("express");
const app = express();
const dotenv = require("dotenv");
const path = require('path');
const cors = require('cors');
const connectDatabase = require('./config/connectDatabase')
dotenv.config({path:path.join(__dirname,'config','config.env')})


const products = require('./routes/product');
const orders =  require('./routes/order');

connectDatabase();

app.use(express.json());
app.use(cors());

app.use('/api/v1',products);
app.use('/api/v1',orders);

//listening to port
const PORT = process.env.PORT||8000
const NODE_ENV=process.env.NODE_ENV

app.listen(PORT,()=>{
  console.log(`server is listening to port ${PORT}  in ${NODE_ENV} `);
  
}); 