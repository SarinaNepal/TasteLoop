const mongoose=require('mongoose');

function connectDB(){
    mongoose.connect(process.env.DB)
    .then(()=>{
        console.log("MongoDB Connected");
    })
    .catch((err)=>{
        console.log("MongoDB connection error",err);
    })
}

module.exports= connectDB;