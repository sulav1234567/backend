var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var Cors = require("cors")
var adminRouter = require("./routes/admin");
var authRouter = require("./routes/auth.routes");
var courseRouter = require("./routes/course.routes");
var moduleRouter=require("./routes/module.routes")
var lessonRouter = require("./routes/lesson.routes")
var InfoRouter = require("./routes/sendInfo.routes")
require("dotenv").config();

var connectDB = require("./models/connect");
connectDB();

var app = express();
app.use(Cors({
   origin: "http://localhost:5173",
    credentials: true,               
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
}))
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "../client/dist")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/user", authRouter);
app.use("/course", courseRouter);
app.use("/module", moduleRouter);
app.use("/lesson", lessonRouter);
app.use("/api", InfoRouter);

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

module.exports = app;
