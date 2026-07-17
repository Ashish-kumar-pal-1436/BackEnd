import { useState, useEffect } from 'react' 
import axios from 'axios' 

//Note We are using axios or fetch, while both will do same work but axios will provide additional features so we use axios

// A CORS (Cross-Origin Resource Sharing) error occurs when a web browser blocks a webpage from making a request to a different domain, protocol, or port because the target server has not explicitly allowed it.

// Example

// Suppose your frontend is running at:

// http://localhost:3000

// and it tries to call an API at:

// http://localhost:5000/api/users

// Even though both are on localhost, they have different ports, so they are considered different origins.

// If the server doesn't allow requests from http://localhost:3000, the browser blocks the request and you may see an error like:

// Access to fetch at 'http://localhost:5000/api/users'
// from origin 'http://localhost:3000'
// has been blocked by CORS policy:
// No 'Access-Control-Allow-Origin' header is present.
// Why does CORS exist?

// CORS is a security feature built into browsers. It prevents malicious websites from accessing data from other websites without permission.
// Alos we can use proxcy to remove this error

import './App.css'

function App() {

  const [Jokes, setJokes] = useState([]) 
  
  useEffect(() => {
     axios.get('/api/jokes')
     .then( (response) => {
       setJokes(response.data)
     })
     .catch( err => console.log(err))
  }) 

  return (
    <>
       <h1>
          This is a joke page
       </h1> 
       <p> Jokes: {Jokes.length} </p> 

       {
         Jokes.map((joke) =>{
              return(
                <div key={joke.id}>
                     <h3> {joke.title} </h3> 
                     <p> {joke.content} </p>
              </div>
              )
         })
       }
    </>
  )
}

export default App
