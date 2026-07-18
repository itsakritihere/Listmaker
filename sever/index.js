const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

const EmployeeModel = require("./models/Employee");
const TodoModel = require("./models/ToDo");

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/employee")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// Get all todos

app.get("/get", (req, res) => {
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err));
});


// Register

app.post("/register", (req, res) => {
    EmployeeModel.create(req.body)
    .then(employee => res.json(employee))
    .catch(err => res.json(err));
});


// Login

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    EmployeeModel.findOne({ email })
    .then(user => {

        if(user){

            if(user.password === password){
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


// Add Todo

app.post("/add", (req, res) => {

    TodoModel.create(req.body)
    .then(result => res.json(result))
    .catch(err => res.json(err));

});


// Update Todo

app.put("/update/:id", (req, res) => {

    const { id } = req.params;

    TodoModel.findByIdAndUpdate(
        id,
        { done: true },
        { new: true }
    )
    .then(result => res.json(result))
    .catch(err => res.json(err));

});


// Delete Todo

app.delete('/delete/:id', (req, res) => {
    const { id } = req.params;

    TodoModel.findByIdAndDelete(id)
        .then(result => res.json(result))
        .catch(err => res.json(err));
});


app.listen(3001, () => {
    console.log("Server is running");
});