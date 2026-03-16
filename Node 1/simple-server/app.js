const http = require('http')

const server = http.createServer((request, response) => {
   switch (request.url) {
      case '/':
         response.end('This is the home page')
         break

      default:
         response.end('The page you are looking for not found')
   }
})

server.listen(3033, function () {
   console.log('Server running on port', 3033)
})