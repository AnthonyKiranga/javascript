http = require('node:http');
//creating the reposnse
listener = function(request, response){
    response.writeHead(200, { 'Content-Type': 'text/html' });
    response.end('<h1>Hello World?!</h1>');
}

//creating the server itself to actualize the response
server = http.createServer(listener);

server.listen(14000);

console.log('Server is running  on port 14000');