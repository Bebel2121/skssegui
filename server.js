
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/login',(req,res)=>{
const {user,pass} = req.body;

if(user === 'admin' && pass === '123456'){
return res.json({success:true});
}

return res.json({success:false});
});

app.listen(3000,()=>{
console.log('Servidor rodando na porta 3000');
});
