var bcrypt = require("bcryptjs");
let User = require("../models/user");
const {
  GenerateAccessToken,
  GenerateRefreshToken,
  VerifyAccessToken,
  VerifyRefreshToken,
} = require("../config/jwt.config");


const login = async (req, res) => {
  let { email, password } = req.body;
  console.log(req.body)

  let findUser = await User.findOne({ "email.value": email });
  if (!findUser)
    return res.status(401).json({
      field: "",
      message: " wrong credentials",
    });

  let comparePassword = await bcrypt.compare(password, findUser.password);
  if (!comparePassword) {
    return res.status(401).json({
      field: "",
      message: " wrong credentials",
    });
  }
  let accesstoken = GenerateAccessToken({
    id: findUser._id,
    role: findUser.role,
  });
  let refreshtoken = GenerateRefreshToken({ id: findUser._id });
  res.cookie("accesstoken",accesstoken,{
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  })
  res.cookie("refreshtoken", refreshtoken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  findUser.refreshToken = await bcrypt.hash(refreshtoken,14);
  await findUser.save();

  res.status(200).json({
    field: "",
    message: "login successful",
  });
};

const register = async (req, res) => {
  try {
    const { fname, lname, email, phonenumber, password, username } = req.body;

    console.log(req.body);

    // 1️⃣ Empty field check
    if (!fname || !lname || !email || !phonenumber || !password || !username) {
      return res.status(400).json({
        message: "Do not leave any field empty",
      });
    }

    // 2️⃣ Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Enter a valid email",
      });
    }

    // 3️⃣ Phone validation
    if (phonenumber.toString().length !== 10 || isNaN(phonenumber)) {
      return res.status(400).json({
        message: "Enter a valid phone number",
      });
    }

    // 4️⃣ Check existing user
    const userExists = await User.findOne({
      $or: [
        { "email.value": email },
        { "phonenumber.value": phonenumber },
        { username: username },
      ],
    });

    if (userExists) {
      return res.status(409).json({
        message: "User with these credentials already exists",
      });
    }

    // 5️⃣ Hash password (CORRECT WAY 🔥)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6️⃣ Create user
    const createUser = new User({
      Fname: fname,
      Lname: lname,
      email: { value: email },
      phonenumber: { value: phonenumber },
      username,
      password: hashedPassword,
    });

    await createUser.save();

    return res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const logout = async (req,res)=>{
  const refreshToken = req.cookies.refreshtoken;
  const accesstoken = req.cookies.accesstoken;

  if (refreshToken) {
    try {
      const decoded = VerifyRefreshToken(refreshToken);

      // Remove refresh token from DB
      await User.findByIdAndUpdate(decoded.id, {
      refreshToken: "" 
      });
    } catch (err) {
      // Token may already be expired or invalid
    }
  }

  // Clear cookie no matter what
  res.clearCookie("refreshtoken", {
    httpOnly: true,
    secure:true,
    sameSite: "strict"
  });
  res.clearCookie("accesstoken", {
    httpOnly: true,
    secure:true,
    sameSite: "strict"
  });

  return res.status(200).json({
    message: "Logged out successfully"
  });


}




module.exports = { login, register,logout };
