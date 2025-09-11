require('dotenv').config();
const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const cookieParser=require('cookie-parser');
const routes=require('./routes/auth');

const app=express();
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
    credentials:true,
}));
console.log('Mongo_url',process.env.MONGO_URL);
app.use('/auth',routes);

mongoose.connect(process.env.MONGO_URL,{
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(()=>{
    console.log('Connected to mongoDb')
    app.listen(process.env.PORT || 5000,()=>console.log('Server running on Port',process.env.PORT || 5000));
})
.catch(err=>console.log("Mongo db connection err",err ));