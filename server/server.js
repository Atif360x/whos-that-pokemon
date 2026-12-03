const app = require('./src/app');
const PORT = process.env.PORT || 3001;
const Database = require('./src/config/database');
const dns = require('dns');

dns.setServers(['0.0.0.0', ,`1.1.1.1`]);


Database().then(() => {

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
})
