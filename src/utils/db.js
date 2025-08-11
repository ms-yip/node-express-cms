// import TodoModel from "./todo.model.js"
// db.todos = TodoModel(sequelize, Sequelize);

import dbConfig from "../config/db.config.js";
// import Sequelize from "sequelize";
// import Sqlite3 from "sqlite3";
import mysql from "mysql2/promise";

let db = {};
const config = dbConfig[dbConfig.dbType];
// if (dbConfig.dbType === "mysql") {
const pool = mysql.createPool(config);
// pool.query 自动处理连接池
// 连接池事件监听
pool.on("connection", () => console.info("[DB] New connection"));
pool.on("release", () => console.info("[DB] Connection released"));
pool.on("error", (err) => console.error("[DB] Error:", err));

// db.query 封装
// db = pool;
db.query = async (...args) => {
  try {
    const result = await pool.query(...args);
    return result;
  } catch (err) {
    // 统一日志
    console.error("[DB ERROR]", err, args);
    // 统一抛出，业务层捕获
    throw err;
  }
};

db.tx = async (operations) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const result = await operations(conn);
    await conn.commit();
    return result;
  } catch (err) {
    await conn.rollback();
        console.error('Transaction failed:', err);

    throw err;
  } finally {
    conn.release();
  }
};





// } else if (condbConfigfig.dbType === "sqlite") {
//   const sqlite3 = Sqlite3.verbose();
//   db = new sqlite3.Database(config.storage);
// } else if (dbConfig.dbType === "sequelize") {
//   const { HOST, USER, PASSWORD, DB, ..._config } = config;
//   const sequelize = new Sequelize(DB, USER, PASSWORD, _config);
//   db.Sequelize = Sequelize;
//   db.sequelize = sequelize;
// } else {
//   throw new Error("Unsupported dbType");
// }
// db.query('SELECT * from role', function (error, results, fields) {
//   if (error) throw error;
//   console.log('The solution is: ', error, results, fields);
// });
export default db;
