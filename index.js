const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();


app.use(express.json());


const JWT_SECRET = "jatin@123";


const users = [] ;

app.post('/signup', function(req,res){
    const username = req.body.username
    const password = req.body.password

    users.push({
        username: username,
        password: password
    })

    res.json({
        message : "User registered successfully"
    })
})

app.post('/signin', function(req,res){
    const username = req.body.username ;
    const password = req.body.password ;

    let foundUser = null;

    for(let i=0;i< users.length ;i++){
        if(users[i].username === username && users[i].password === password){
            foundUser = users[i] ;
        }
    }
    if(!foundUser){
        res.json({
            message: "invalid credentials"
        })
        return 
    }
    else {
        const token = jwt.sign({
            username
        } , JWT_SECRET);

        res.json({
            message: "user signed in successfully",
            token: token
        })
    }



})


function auth (req,res,next){
    const token = req.headers.token ;
    const decodedData = jwt.verify(token ,JWT_SECRET);
    if(decodedData.username){
        next()
    }
    else{
        res.json({
            message: "Unauthorized"
        })
    }

}

app.get('/me', function(req,res){

    const token = req.headers.token ;
    const decodedData = jwt.verify(token , JWT_SECRET);

    if(decodedData.username){
        let userFound = null ;
        for(let i=0;i < users.length ; i++){
            if(users[i].username === decodedData.username){
                userFound = users[i] ;

            }

        }
        res.json({
            username: userFound.username,
            password: userFound.password 
        })

    }

})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});