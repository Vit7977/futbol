import mysql from "mysql2";
import { DBConfig } from "./config.js";

const pool = mysql.createPool({
  host: DBConfig.host,
  user: DBConfig.user,
  password: DBConfig.password,
  database: DBConfig.name,
  idleTimeout: 60000,
  maxIdle: 10,
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool.promise();
