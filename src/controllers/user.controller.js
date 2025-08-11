import {
  getAllUsers,
  createUser,
  findUserByUsername,
  verifyPassword,
  generateCaptcha,
  updateLastLoginTime,
} from "../services/user.service.js";
import authConfig from "../config/auth.config.js";
import jwt from "jsonwebtoken";
import wrapController from "./index.js";


export const getUsers = wrapController(async (req, res) => {
  return await getAllUsers();
});

export const addUser =  wrapController(async (req, res) => {
  return await createUser(req.body);
});
// async (req, res) => {
//   try {
//     const user = await createUser(req.body);
//     res.status(201).json(user);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

export const login = async (req, res) => {
  const params = req.body;
  // if (!req.session.captcha) {
  //   res.send({
  //     code: "001001",
  //     data: null,
  //     msg: "验证码有误，换一张试试呢",
  //   });
  // } else if (
  //   params.captcha.toLowerCase() != req.session.captcha.toLowerCase()
  // ) {
  //   res.send({
  //     code: "001002",
  //     data: null,
  //     msg: "验证码输入有误",
  //   });
  // } else {
  const { username, password } = params;
  const user = await findUserByUsername(username);
  const valid = await verifyPassword(password, user.password);
  // if (!user) return res.status(401).json({ error: '用户不存在' });
  // if (!valid) return res.status(401).json({ error: '密码错误' });
  // 安全策略，不过多暴露信息
  if (!user || !valid) {
    res.status(200).json({ error: "用户或密码错误" });
  }
  delete user.password; // 删除密码字段，避免泄露
  // 生成 JWT
  const JWT_SECRET = authConfig.jwt.secret;
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role_id: user.role_id,
      role_name: user.role_name,
    },
    JWT_SECRET,
    { expiresIn: "2h" }
  );
  await updateLastLoginTime(user.id);

  res.json({
    code: "0",
    data: {
      ...user,
      token,
    },
  });
  // }
};

export const getCaptcha = async (req, res) => {
  try {
    const captcha = await generateCaptcha();
    // 将验证码存储在 session 中
    req.session.captcha = captcha.text;
    res.type("svg").send(captcha.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    // base拦截器会做校验，这里不需要再校验
    if (req.currentUser) {
    res.send({
      code: "0",
      data: req.currentUser,
    });
    } else {
      res.status(401).json({ error: "未授权访问" });
    }

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { user_name, nick_name, email, password, role_id } = req.body;
};
