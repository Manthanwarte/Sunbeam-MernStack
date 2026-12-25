const express = require ('express')
const dotenv = require ('dotenv')
dotenv.config()

const app = express()

app.use(express.json())

app.get("/", (req,res)=>{
    res.send("HELLO ALIEN!")
})

app.get("/greet", (req,res)=>{
    res.send("HELLO PANDA!")
})

app.listen(process.env.PORT, (err)=>{
    if(!err)
        console.log('server is started ')
    else
        console.log('server is not running')
})