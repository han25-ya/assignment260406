    const {spawn} = require('child_process')
    const http = require('http')
    const fs = require('fs');
    const path = require('path');

    const server = http.createServer((req, res) => {
         
            let body = [];
            req.on("data", chunk => {
                body.push(chunk);
            });
            req.on("end", () => {
                const { code } = Buffer.concat(body).toString();
                // const filePath = path.join(__dirname, 'temp_code.py');
                fs.writeFile('./temp_code.py', code,'utf-8', (err) => {
                    const pythonProcess = spawn('python', ['temp_code.py']);
                    let responseData = '';
                    // if (err) {
                    //     console.error(`Error writing file: ${err}`);
                    //     res.writeHead(500, { "Content-Type": "application/json" });
                    //     res.end(JSON.stringify({ error: "Internal Server Error" }));
                    //     return;
                    // }
                    pythonProcess.stdout.on('data', (data) => {
                        responseData += data.toString();
                    });
                    // pythonProcess.stderr.on('data', (data) => {
                    //     console.error(`Error: ${data}`);
                    // });
                    pythonProcess.on('close', (code) => {
                        res.writeHead(200, { "Content-Type": "application/json" });
                        res.end(JSON.stringify({ result: responseData }));
            });
        });
    });
          

})
server.listen(3000, () => {
        console.log('Server listening on port 3000');
    });