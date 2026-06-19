require('dotenv').config();
const connectToMongo=require('./db');
const cors = require("cors");

connectToMongo();
const express = require('express');
const app = express()
app.use(cors());
const port = process.env.PORT;
app.use(express.json());
//Routes
//Auth-:
app.use("/ecommerceapi/auth",require("./routes/auth"))
app.use("/ecommerceapi/category",require("./routes/category"))
app.use("/ecommerceapi/product",require("./routes/product"))



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})