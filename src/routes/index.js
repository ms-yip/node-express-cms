import BaseController from "./base.js";
import userRouter from "./user.route.js";
import authRouter from "./auth.route.js";
import tagRouter from "./tag.route.js";
import categoryRouter from "./category.route.js";
import bannerRouter from "./banner.route.js";
import articleRouter from "./article.route.js";
import commentRouter from "./comment.route.js";
import replyRouter from "./reply.route.js"; 

// app.use(path, router) → 集中式路由管理
// Router({ prefix }) → 去中心化模块封装
// const router = express.Router({ prefix: '/v2' }); // 自包含前缀
// router.get('/img_code', handler); // 最终路径：/v2/img_code

export default function registerRoutes(app) {
  // app.use(BaseController);
  app.use("/api/users", userRouter);
  app.use("/api", authRouter);
  app.use("/api/tags", tagRouter);
  app.use("/api/categories", categoryRouter);
  app.use("/api/banners", bannerRouter);
  app.use("/api/articles", articleRouter);
  app.use("/api/comments", commentRouter);
  app.use("/api/replies", replyRouter);
}
