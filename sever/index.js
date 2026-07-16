const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const app= express()
const EmployeeModel = require('./models/Employee')
app.use(express.json())
app.use(cors())
mongoose.connect("mongodb://127.0.0.1:27017/employee")
app.post('/login', (req,res)=>{
    const {email,password}=req.body;

    EmployeeModel.findOne({email})
    .then(user=>{
        if(user){
            if(user.password===password){
                res.json("Success");
            }
            else{
                res.json("Password is incorrect");
            }
        }
        else{
            res.json("No record found");
        }
    })
    .catch(err => res.json(err));
});
app.post('/register', (req,res)=>{
EmployeeModel.create(req.body)
.then(employe => res.json(employee))
.catch(err => res.json(err))

})
app.listen(3001, () => {
    console.log("Server is running")
})