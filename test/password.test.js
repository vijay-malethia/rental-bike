import { hashPassword, comparePassword } from "../src/utils/password.util.js";

const testPassword = async () => {
  const password = "Rahul@123";
  const password2 = "Rahul@123";

  // Generate hash
  const hashedPassword = await hashPassword(password);
  const hashedPassword2 = await hashPassword(password2);

  console.log("Original:", password);
  console.log("Hashed:", hashedPassword);
  console.log("Hashed2:", hashedPassword2);

  // Verify correct password
  const isCorrect = await comparePassword(hashedPassword2, hashedPassword);

  console.log("Correct password:", isCorrect);

  // Verify incorrect password
  const isIncorrect = await comparePassword("WrongPassword", hashedPassword);

  console.log("Wrong password:", isIncorrect);
};

testPassword();
