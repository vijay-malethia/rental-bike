import cloudinary from "../src/config/cloudinary.js";

console.log(
  "Cloudinary configured:",
  Boolean(
    cloudinary.config().cloud_name &&
    cloudinary.config().api_key &&
    cloudinary.config().api_secret,
  ),
);

// To check config cmd
// node --env-file=.env test/cloudinary.test.js
