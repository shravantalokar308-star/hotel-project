const express=require('express');
const path=require('path');
const app=express();

const userrouter=require('./routers/hoteluser.js');
const {hoteladmin}=require('./routers/hoteladmin.js');

app.use(express.urlencoded({ extended: true })); 
app.use(userrouter);
app.use(hoteladmin);

app.set('view engine', 'ejs');
app.set('views', 'views');
app.use(express.static(path.join(__dirname,'/public')));

const port=process.env.PORT ||10000;

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
})