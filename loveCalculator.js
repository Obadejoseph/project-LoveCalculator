const http = require('http');
const fs = require('fs');
const PORT = 3000;
const db = require('./results.json')

function getRandomScore() {
  return Math.floor(Math.random() * 101);
}
function getRecommendation(average) {
  if (average <= 30) return "Uh-oh... Maybe stay friends";
  if (average <= 60) return "There's potential. Keep trying";
  if (average <= 85) return "You both are a great match";
  return "Perfect soulmates";
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/calculate') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const { name1, name2 } = JSON.parse(body);
        // console.log(`${name1}, ${name2}`, body); 

        if (!name1 || !name2) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: "Both names are required." }));
        }

        console.log("Calculating compatibility...");
        setTimeout(() => {
          console.log("Analyzing hearts...");
          setTimeout(() => {
            console.log("Generating result...");

            const score1 = getRandomScore();
            const score2 = getRandomScore();
            const average = Math.round((score1 + score2) / 2);
            const message = getRecommendation(average);

            const result = {
              name1,
              score1,
              name2,
              score2,
              average,
              message
            };
            console.log(result);


            db.push(result)
            

           
            fs.writeFileSync('results.json', JSON.stringify(db,null,2), 'utf-8');
             
// return

          
         let textResult ="" //`${name1} scored ${score1}%\n${name2} scored ${score2}%\nAverage: ${average}% - ${message}\n\n`;
            // fs.appendFileSync('results.txt', JSON.stringify);
            for (let index = 0; index < db.length; index++) {
             textResult += `${db[index].name1} scored ${db[index].score1}%\n${db[index].name2} scored ${db[index].score2}%\nAverage: ${db[index].average}% 
             - ${db[index].message}\n\n`;
            
              
            }
              fs.writeFileSync('results.txt', textResult,"utf-8");


            res.writeHead(200, { 'Content-Type': 'application/json' });
            
            res.end(JSON.stringify(result));
          },3000);
        },2000);
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Invalid JSON format" }));
      }
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
