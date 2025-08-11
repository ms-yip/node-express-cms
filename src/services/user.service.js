import db from "../utils/db.js";
import bcrypt from "bcrypt";
import  svgCaptcha from "svg-captcha";
import sql from "../sql/user.js";
import emailHandler from "../utils/email.js";

export const getAllUsers = async () => {
  const [rows] = await db.query(sql.QueryAllUsers);
  return rows;
};

export const createUser = async (data) => {
const { name, nick_name, email, password, role_id } = data;
  // 检查用户名/邮箱是否已存在
  const [exist] = await db.query(sql.QueryUserIdByNameOrEmail, [name, email]);
  if (exist.length) throw new Error("用户名或邮箱已存在");

  // 密码加密
  const hash = await bcrypt.hash(password, 10);

  const [result] = await db.query(
    sql.CreateUser,
    [name, nick_name, email, hash, role_id]
  );
  return { id: result.insertId, name, email };
};

export const findUserByUsername = async (username) => {
  const [rows] = await db.query(sql.QueryByUserName, [
    username,
  ]);
  return rows.length ? rows[0] : [];
};

export const verifyPassword = async (inputPassword, hash) => {
  // return bcrypt.compare(inputPassword, hash);
  return inputPassword === hash; // 简化验证逻辑，实际应用中应使用 bcrypt
};


export const updateLastLoginTime = async (userId) => {
  const [result] = await db.query(sql.UpdateUserById, [{ last_login_time: new Date() }, userId]);
  // 更新登录时间
  return result.affectedRows > 0;
};

export const generateCaptcha = async () => {
  const captcha = svgCaptcha.create({
    size: 5, // 验证码长度
    ignoreChars: "o0i1", // 要排除的字符
    noise: 1, // 干扰线条数量
    color: true, // 验证码的字符是否有颜色，默认没有，如果设定了背景，则默认有
    background: "#4dffc9", // 验证码图片背景颜色
    width: 150, // 宽度
    height: 50, // 高度
    viewBox: "0,0,150,50", // viewBox
  });
  return captcha;
};



/**
 * @description 忘记密码，暂未实现后续重置密码操作
 */
export const sendEmail = async () => {
	const mailOptions = {
		// from: `"来自${config.blogName}" <${config.email.auth.user}>`,
		// to: config.authorEmail,
		// subject: `${config.blogName}《通知邮件》`, // 主题
		text: '找回密码', // 发送text内容
		// html: '<b>Hello world?</b>' // 发送html内容
	};
	emailHandler.sendEmail(mailOptions).then(info => {
		console.log('邮件发送成功', info);
	}, error => {
		console.log('邮件发送失败', error);
	});
}
