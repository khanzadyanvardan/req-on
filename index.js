import http from "http"
import fs from "fs/promises"
import queryString from "querystring"

const server = http.createServer(async(req, res)=>{
    if(req.url == '/' && req.method == 'GET'){
        const content = await fs.readFile('pages/home.html', 'utf-8')
        res.writeHead(200, {'content-type':'text/html'})
        res.end(content)
    }else if(req.url == '/add' && req.method == 'GET'){
        const content = await fs.readFile('pages/add.html', 'utf-8')
        res.writeHead(200, {'content-type':'text/html'})
        res.end(content)
    }else if(req.url == '/add' && req.method == 'POST'){
        let body = '';
        req.on('data', chunk => body+= chunk)
        req.on('end', async()=>{
            let users = [];
            try{
                let data = await fs.readFile('data.json', 'utf-8')
                users = JSON.parse(data);
            }catch{
                users = []
            }
            const {first, last} = queryString.parse(body)
            users.push({first, last})
            await fs.writeFile('data.json', JSON.stringify(users, null, 2));
        })
        res.writeHead(302, {location:'/'})
        res.end("")
    }
})

server.listen(4030)

