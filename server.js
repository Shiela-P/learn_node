// essentailly importing the module
const http = require('http');
const fs = require('fs');

// Creating the server. Callback function is called every time a request to the server is made
const server = http.createServer((req, res) => {
    console.log('request made');

      // set header content type
      res.setHeader('Content-Type', 'text/html');

      let path = './views/';
      switch(req.url){
        case '/':
            path += 'index.html';
            res.statusCode = 200;
            break; //otherwise it does all of the ones underneath
        case '/about':
            path += 'about.html';
            res.statusCode = 200;
            break;
        case '/about-me':
            res.statusCode = 301;
            res.setHeader('Location', '/about');
            res.end();
            break;
        default:
            path += '404.html';
            res.statusCode = 404;
            break;
      }

    
      //Send html file, callback is called when file is read
      fs.readFile(path, (err, data) => {
            if (err) {
                console.log(err);
                res.end(); // make sure to end the request here too just in case it never reaches the else so it doesn'tnjust stay open.
            }
            else{
                // res.write(data); we're just passing one thing so we don't need this
                res.end(data);
            }
      })

});

//Make the server listen for requests (port number, host name, function that fires when server starts listening)
server.listen(3000, 'localhost', () => {
    console.log('listening for requests on port 3000');
})