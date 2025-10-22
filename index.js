import express from 'express';
const app=express();
const PORT=3000;

app.use(express.json());
let teaData=[];
let nextId=1;
app.post("/tea",(req,res)=>{
    const {name, price}= req.body
    const newTea={id:nextId++, name, price};
    teaData.push(newTea);
    res.status(201).send(newTea);
});

app.get("/tea",(req,res)=>{
    res.status(200).send(teaData);
});

app.get("/tea/:id",(req,res)=>{
    const tea=teaData.find(t=>t.id===parseInt(req.params.id));
    if(!tea){
        return  res.status(404).send({message:"Tea not found"});
    }
    res.status(200).send(tea);
});

app.put("/tea/:id",(req,res)=>{
    const tea=teaData.find(t=>t.id===parseInt(req.params.id));
    if(!tea){
        return res.status(404).send({message:"Tea not found"});
    }
    const {name,price}=req.body;
    tea.price=price;
    tea.name=name;
    res.status(200).send(tea);
});

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});