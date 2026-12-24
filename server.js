const express = require("express");

const app = express();
app.use(express.json());
app.post("/squares",(req,res)=>{
	let {a,b,c}=req.body;
	if (a===b || b === c || c ===a){
        res.send("massmaharaja number");
    }
    else {
        res.send("not massmaharaja number");
    }
	
})
app.listen(3000, () => {
    console.log("Server running on port 3000");
});