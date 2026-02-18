var bcrypt = require("bcryptjs");
let User = require("../models/user");
const {
  VerifyAccessToken,
  VerifyRefreshToken,
} = require("../config/jwt.config");

const authUser = async (req, res, next) => {
  let AccessToken = req.cookies.accesstoken;
  console.log(AccessToken)
  if (!AccessToken) {
    return res.status(401).json({
      message: "unauthorized please login",
    });
  }
  try {
    let payloadaccess = VerifyAccessToken(AccessToken);
    var userID = payloadaccess.id;

    if (!userID) {
      req.clearCookie("refreshtoken");
       req.clearCookie("accesstoken");
      return res.status(401).json({
        message: "Access Denied",
      });
    }

    let finduser = await User.findOne({ _id: userID }).select("-password -__v");
    if (!finduser) {
      req.clearCookie("refreshtoken");
       req.clearCookie("accesstoken");
      return res.status(401).json({
        message: "unauthorized access",
      });
    }
    req.user = finduser;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(402).json({
        code: "ACCESS_TOKEN_EXPIRED",
        message: "Access token expired",
      });
    }

    return res.status(401).json({
      code: "INVALID_ACCESS_TOKEN",
      message: "Invalid access token",
    });
  }
};

const allowroles = (...roles)=>{
  return (req,res,next)=>{
    if(!roles.includes(req.user.role))
      {
    return res.status(401).json({
        message:"forbidden: you have no permission to perform this action"
      })
    }

   next()

  }

  }


module.exports = {authUser,allowroles};
