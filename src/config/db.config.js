export default {
  dbType: "mysql", // 可选: 'mysql' | 'sqlite' | 'sequelize'
  mysql: {
    connectionLimit: 10,
    host: "localhost",
    user: "root",
    password: "root",
    database: "vue3blog-express-backand",
    multipleStatements: true, // 允许多条语句
  },
  sqlite: {
    storage: "./db.sqlite",
  },
  sequelize: {
    HOST: "127.0.0.1",
    USER: "root",
    PASSWORD: "root",
    DB: "vue3blog-express-backand",
    port: 3306,
    dialect: "mysql",
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
};
