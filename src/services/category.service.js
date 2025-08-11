import db from "../utils/db.js";
import sql from "../sql/category.js";

export const getAllCategory = async (getCount) => {
  const [rows] = await db.query(getCount ? sql.QueryCategoryAndCount : sql.QueryAllCategories);
  return rows
};

export const getCategorySum = async () => {
  const [rows] = await db.query(sql.GetCategoryCount);
  return rows
};


export const getArticlesCount = async () => {
  const [rows] = await db.query(sql.QueryCategoryAndCount);
  return rows;
}


export const getAdminCategoryPage = async (params) => {

  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);
  const sqlParams = [(pageNo - 1) * pageSize, pageSize]
  const [
    [list, total]
  ] = await db.query({
    sql: sql.GetCategoryAdminPage,
    values: sqlParams
  })
  return {
    list,
    total: total[0].total,
    pageNo,
    pageSize
  }
}

export const updateAdminCategory = async (data) => {
  const {
    category_name,
    poster,
    id
  } = data;
  const [result] = await db.query(sql.AdminUpdateCategory, [{
    category_name,
    poster
  }, id]);
  // 更新登录时间
  return result.affectedRows > 0;
}