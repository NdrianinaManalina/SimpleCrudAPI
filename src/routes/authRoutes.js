const experss =  requires("express");
const { register, login } = require("../controllers/authController")

const router = experss.Router();

router.post("/register", register);
router.post("/login", register);

module.exports = router;