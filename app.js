const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  const dateTime = new Date().toISOString();
  const data = { timedate: dateTime };
  fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
