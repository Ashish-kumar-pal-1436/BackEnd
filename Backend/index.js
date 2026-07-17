const express = require('express')

const app = express() 

app.disable("x-powered-by"); 

app.get('/', (req, res) => {
    res.send("Hello Guy's, Welcome to the server !!")
}) 

app.get('/api/jokes', (req, res) =>{
    const jokes = [

         {
            id:1,
            title: 'A joke',
            content: 'This is A joke'
         },
         {
            id:2,
            title: 'B joke',
            content: 'This is B joke'
         },
         {
            id:3,
            title: 'C joke',
            content: 'This is C joke'
         },
         {
            id:4,
            title: 'D joke',
            content: 'This is D joke'
         },
         {
            id:5,
            title: 'E joke',
            content: 'This is E joke'
         },

    ] 

    res.json(jokes)
})

const port = process.env.PORT || 3000

app.listen(port, () =>{
    console.log(`Server is running on port ${port}`)
})