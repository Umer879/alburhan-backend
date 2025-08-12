const bcrypt = require('bcrypt');

(async () => {
  const plainPassword = 'MyAdmin@123';
  const hash = await bcrypt.hash(plainPassword, 10);
  console.log(hash);
})();
