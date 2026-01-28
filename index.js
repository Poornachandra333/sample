const express =require("express");
const app=express();

app.get("/",(req,res) => {
    res.send("I will deploy the project using spring within 1 month ");
});

app.listen(3000, () => {
    console.log("Server running successfully");
});