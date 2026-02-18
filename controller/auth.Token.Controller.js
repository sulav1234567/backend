const bcrypt = require("bcryptjs");
const User = require("../models/user");
const {
  VerifyRefreshToken,
  GenerateRefreshToken,
  GenerateAccessToken,
  VerifyAccessToken,
} = require("../config/jwt.config");
const user = require("../models/user");

const RefreshToken = async (req, res) => {
   let now = new Date()
  console.log(now.getHours(),now.getMinutes())
  const refreshToken = req.cookies.refreshtoken;

  if (!refreshToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = VerifyRefreshToken(refreshToken);

    var user = await User.findById(decoded.id);
    if (!user || !user.refreshToken) {
      res.clearCookie("refreshtoken");
      res.clearCookie("accesstoken");
      return res.status(401).json({ message: "Unauthorized" });
    }

    const isValid = await bcrypt.compare(refreshToken, user.refreshToken);

    if (!isValid) {
      res.clearCookie("refreshtoken");
      res.clearCookie("accesstoken");
      user.refreshToken=""

      return res.status(401).json({ message: "Refresh token invalid" });
    }

    const newRefreshToken = GenerateRefreshToken({ id: user._id });
    const newAccessToken = GenerateAccessToken({
      id: user._id,
      role: user.role,
    });

    const hashedRefreshToken = await bcrypt.hash(newRefreshToken, 14);
    user.refreshToken = hashedRefreshToken;
    await user.save();

    res.cookie("refreshtoken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    res.cookie("accesstoken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      message: "Token refreshed",
      accessToken: newAccessToken,
    });
  } catch (err) {
    res.clearCookie("refreshtoken");
    res.clearCookie("accesstoken");
    user.refreshToken="";
    await user.save()
    return res.status(401).json({
      message: "Refresh token expired or invalid",
    });
  }
};

module.exports = RefreshToken;
