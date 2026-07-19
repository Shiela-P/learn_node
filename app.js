const express = require('express');

// express app
//above (the "import") we re creating a function. Now we want to invoke the unctio to create an express app
const app = express();

// listen for requests on server. argument is port number. automatically listens on localhost
app.listen(3000);

// listening for get requests on the '/' url, function to be called whenever this get requestis made to server
app.get('/', (req, res) => {
    res.send('<p>wow!</p>'); //automatically infers content type and sets content header without you having to specify! Do not need to set status code either
})