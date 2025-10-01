const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

// Endpoint to get results
app.get('/api/results', (req, res) => {
  const results = [
    { id: 1, student: 'Ronak Padmani', subject: 'JAVA', grade: 'A' },
    // Add more results as needed
  ];
  res.json(results);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
