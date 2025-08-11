import db from "../utils/db.js";
import sql from "../sql/tag.js";

export const getAllTags = async (getCount) => {
  console.log('getCount',getCount) 
  const [rows] = await db.query(getCount ? sql.QueryTagAndCount : sql.QueryAllTags);
  return rows
};


export const getArticlesCount = async () => {
  const [rows] = await db.query(sql.QueryTagAndCount);
  return rows;
}


export const getAdminTags = async (params) => {

    const pageNo = Number(params.pageNo || 1);
    const pageSize = Number(params.pageSize || 10);
    const sqlParams = [(pageNo - 1) * pageSize, pageSize]
    const [[list, total]] = await db.query({ sql: sql.GetTagAdminPage, values: sqlParams })
    return {
        list,
        total: total[0].total,
        pageNo,
        pageSize
    }
}