const bcrypt = require('bcrypt');

async function generateHashedPassword() {
  const plainPassword = "Kota@2023"; // 👈 your real password here
  const hashedPassword = await bcrypt.hash(plainPassword, 10);
  console.log("Hashed Password:", hashedPassword);
}

generateHashedPassword();
