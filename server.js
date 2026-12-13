const http = require('http');
const express= require('express');
const app=express();
const PORT = process.env.PORT || 3000;

app.get('/', (req,res)=>{
  res.end("welcome to express server 3.0  " ) 
});

app.listen(PORT, ()=>{
  console.log(`server is running on port ${PORT}`);
});