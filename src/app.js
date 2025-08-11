import express from 'express';
// import bodyParser from 'body-parser'; // 这里不需要 bodyParser，因为 express 已经内置了 JSON 和 URL 编码解析
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import session from 'express-session';
import cookieParser from 'cookie-parser';
// import compression from 'compression';

import errorMiddleware from './middlewares/error.middleware.js';
import NotFound from './middlewares/error.notfound.js';
import registerRoutes from './routes/index.js'
import sessionConfig from './config/session.config.js';

const app = express()
const corsOptions = {
    origin: '*'
}
app.use(cors(corsOptions))
// 日志中间件
app.use(morgan('dev'));

// 安全相关 HTTP 头
app.use(helmet());

// 解析 cookie
app.use(cookieParser());

// session 管理
app.use(session({
  secret: sessionConfig.session.secret,       // 会话签名密钥 --@TODO 建议用 .env 管理
  resave: false,                // 是否强制保存未修改的会话
  saveUninitialized: true,      // 是否保存未初始化的会话
  cookie: {                     // Cookie 配置
    path: '/',                  // Cookie 生效路径
    httpOnly: true,             // 禁止客户端 JavaScript 访问
    secure: false,              // 仅 HTTPS 传输
    maxAge: null                // Cookie 过期时间
  },
}));


// 解析 json 请求体
app.use(express.json());
// 解析 urlencoded 请求体
app.use(express.urlencoded({ extended: true }));
// app.use(bodyParser.json()); // express 已经内置了 JSON 解析  
// app.use(bodyParser.urlencoded({ extended: true })); // express 已经内置了 URL 编码解析

// 使用默认压缩设置
// app.use(compression());


app.get('/', (req, res) => {
    res.json({
        message: 'hello！'
    })
})
registerRoutes(app)

// catch 404 and forward to error handler
app.use(NotFound);
app.use(errorMiddleware);
export default app;