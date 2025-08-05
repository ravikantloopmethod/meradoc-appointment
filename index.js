const express=require("express")
const app= express()
const dotenv=require("dotenv")
const { default: axios } = require("axios")
dotenv.config()
let port=5001
app.get("/",(req,res)=>{
    res.send({message:"Hello Appointment"})
})
let urlToCallUser=`http://${process.env.USER_SERVICE}:5000`
let urlToCallPharmacy=`http://${process.env.PHARMACY_SERVICE}:5002`

console.log("urlToCall",urlToCallUser)
console.log("urlToCallPharmacy",urlToCallPharmacy)
app.post("/checkConnectionUser",async(req,res)=>{
    try{
        let userService= await axios.get(urlToCallUser)
        // console.log("userService",userService)
        res.send({message:userService.data})

    }catch(err){
        console.log("err in userCheck",err)
        res.status(500).send({message:"something went wrong in userConnection"})
    }
})

app.post("/checkConnectionPharmacy",async(req,res)=>{
    try{
        let pharmacyService= await axios.get(urlToCallPharmacy)
        console.log("pharmacyService",pharmacyService.data)
        res.send({message:pharmacyService.data})

    }catch(err){
        res.status(500).send({message:"something went wrong in pharmacyConnection"})
    }
})
app.listen(port,()=>{
    console.log("server is running at 5001")
})
