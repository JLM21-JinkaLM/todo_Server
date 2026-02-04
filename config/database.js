const mongoose = require("mongoose");
const dotenv = require('dotenv').config()

const dbConnect = ()=>{
    mongoose.connect(process.env.DATABASE_URL).then(()=>{console.log('mongodb connected')})
    .catch((error)=>{
        console.log('connection issue in DB')
        console.log(error.message);
        process.exit(1);
    })
}

module.exports = dbConnect;