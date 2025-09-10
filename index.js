const express = require('express');
const fs = require('fs');
const port =5000;
const user = require('./MOCK_DATA.json');
const path =require('path');
const rand =require("./randomNum.js");
const { isUtf8 } = require('buffer');


const app = express();

app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use(express.static(__dirname));

app.get('/',(req,res)=> {
    fs.readFile("index.html","utf8",(err,data)=>{
        if(err)
        {
            console.log(err);
        }
        else{
            res.type('.html');
             res.send(data);
        }
    });
    // res.send("This is home page");
})


app.post('/login',(req,res)=>{
    const recMail=req.body.email;
    const recPass=req.body.password;
    const currUser=user.find(u=>u.email===recMail&&u.password===recPass);
    if(!(currUser))
    {
        res.status(401).json("Invalid email or password");
    }
    else
    {
        // filepath=path.join(__dirname,'Details.html')
        res.redirect(301,`details.html?userid=${currUser.id}`);
    }
});

app.get('/details',(req,res)=>{
    const currUSer=user.find(u=>u.id===req.query.userid);
    if(!currUSer){
        res.status(404).json("not founded");
    }
        
    else {
        res.json(currUSer);}
});

app.post('/newuser',(req,res)=>{
    
    const data = req.body;
    
    let id = `${rand(2)}-${rand(3)}-${rand(4)}`;
    while(user.find(u=>u.id===id))
    {
        id = `${rand(2)}-${rand(3)}-${rand(4)}`;
    }
    user.push({id,...data});

    fs.writeFile("./MOCK_DATA.json",JSON.stringify(user,null,2),(err,data)=>{
        const newuser =user.find(u=>u.id===id);
        
        res.json(newuser);});

});

app.route('/user/:id')
        .patch((req,res)=>{
            const data=req.body;
            const id=req.params.id;
            const index=user.findIndex(u=>u.id===id);

            user[index].first_name=data.first_name;
            user[index].last_name=data.last_name;
            user[index].email=data.email;
            user[index].password=data.password;

            fs.writeFile("./MOCK_DATA.json",JSON.stringify(user,null,2),(err,data)=>{
            res.json("done...")
        });
     })
       
     app.route('/user/:id')
  .delete((req, res) => {
    const id = req.params.id;
    const index = user.findIndex(u => u.id === id);

    user.splice(index, 1);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(user, null, 2), (err) => {
      if (err) {
        return res.status(500).json("Error saving file");
      }
      res.json("User deleted successfully");
    });
  });
app.get('/user/:id', (req, res) => {
  const currUser = user.find(u => u.id === req.params.id);

  res.json(currUser);
});


app.get('./newacc',(req,res)=>{
    data=fs.readFile('./newacc','utf8',(err,data)=>{});
    res.type('.html').send(data);
})

app.listen(port,console.log("Server is up at port ",port));