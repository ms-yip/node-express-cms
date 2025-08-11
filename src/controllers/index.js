export default function wrapController(fn) {
  return async function (req, res, next) {
    try {
      const result = await fn(req, res, next);
      // 正常返回
      res.json({
        code: "0",
        data: result,
        msg: ""
      });
    } catch (err) {
      // 统一错误返回
      res.json({
        code: "1",
        data: null,
        msg: err.message || "服务器错误"
      });
    }
  };
}