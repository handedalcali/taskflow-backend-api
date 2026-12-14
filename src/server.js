const { createApp } = require('./app');

const port = Number(process.env.PORT) || 3000;
const app = createApp({ dataFile: process.env.DATA_FILE });
app.listen(port, () => {
  console.log(`TASKFLOW API http://localhost:${port} adresinde hazir.`);
});
