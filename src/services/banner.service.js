import db from "../utils/db.js";
import sql from "../sql/banner.js";

export const getPcBanner = async () => {
  const [rows] = await db.query(sql.GetPcBanners);
  return rows;
};
export const getWebappBanner = async () => {
  const [rows] = await db.query(sql.GetWeappBanners);
  return rows;
};
