let jwt = require("jsonwebtoken");


let GenerateAccessToken =(data)=>{
    const AccessToken = jwt.sign(data,process.env.JWT_Access_Token_Secret,{expiresIn:"15m"});
    return AccessToken;
}

let GenerateRefreshToken =(data)=>{
    const RefreshToken = jwt.sign(data,process.env.JWT_Refresh_Token_Secret,{expiresIn:"7d"});
    return RefreshToken;
}


let VerifyAccessToken = (token)=>{
  
        return jwt.verify(token,process.env.JWT_Access_Token_Secret);
    
}

let VerifyRefreshToken = (token)=>{
   
        return jwt.verify(token,process.env.JWT_Refresh_Token_Secret);
   
}

module.exports = {
    GenerateAccessToken,
    GenerateRefreshToken,
    VerifyAccessToken,
    VerifyRefreshToken
}