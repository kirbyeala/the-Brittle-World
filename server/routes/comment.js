const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  addComment,
  getComments
} = require("../controllers/comment");

router.post("/", auth, addComment);
router.get("/:postId", getComments);

module.exports = router;