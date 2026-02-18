var express = require("express");
var {
  createLesson,
  editLesson,
  deleteLesson,
} = require("../controller/lessons.controller");
const router = express.Router();
const { authUser, allowroles } = require("../middlewares/protected.middleware");
const { upload, deletefile } = require("../config/multerconfig");
let conditionalUpload = (req, res, next) => {
  let uploader;
  if (req.body.contenttype != "internetcontent") {
    uploader = upload("all").single("lessonfile");
  } else {
    uploader = upload("image").none();
  }
  uploader(req, res, (err) => {
    if (err) {
      return res.status(401).json({
        message: err.message,
      });
    }

    next();
  });
};

router.post(
  "/create/:moduleid",
  authUser,
  allowroles("admin"),
  conditionalUpload,
  createLesson,
);
router.post(
  "/edit/:lessonid",
  authUser,
  allowroles("admin"),
  upload("image").single("lessonfile"),
  editLesson,
);
router.post(
  "/delete/:lessonid",
  authUser,
  allowroles("admin"),
  upload("image").none(),
  deleteLesson,
);

module.exports = router;
