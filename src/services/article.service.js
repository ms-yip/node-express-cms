import db from "../utils/db.js";
import sql from "../sql/article.js";
import catsql from "../sql/category.js";
import tagsql from "../sql/tag.js";

export const getTopRead = async (params) => {
  const [rows] = await db.query(sql.GetTopRead, [Number(params.count)]);
  return rows;
};

export const getArticlePage = async (params) => {
  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);

  const [[list, total]] = await db.query(sql.GetPagedArticle, [
    (pageNo - 1) * pageSize,
    pageSize,
  ]);

  list.forEach(handleCategoryAndTag);

  return {
    list,
    pageNo,
    pageSize,
    total: total[0].total,
  };
};

export const getAdminArticlePage = async (params) => {
  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);

  const [[list, total]] = await db.query(sql.GetArticlePageAdmin, [
    (pageNo - 1) * pageSize,
    pageSize,
  ]);
  list.forEach(handleCategoryAndTag);

  return {
    list,
    pageNo,
    pageSize,
    total: total[0].total,
  };
};

/**
 * @param {Number} id 当前文章的id
 * @description 查询上一篇和下一篇文章的id
 */
export const getNeighbors = async (params) => {
  const id = Number(params.id);
  const [[prev, next]] = await db.query(sql.QueryPreAndNextArticleIds, [
    id,
    id,
  ]);
  return {
    prev: prev || null,
    next: next || null,
  };
};

export const updataReadCount = async (params) => {
  const [result] = await db.query(sql.UpdateReadSum, [params.id]);
  return result.affectedRows > 0;
};

export const updatePrivate = async (id) => {
  const [result] = await db.query(sql.UpdateArticlePrivate, [
    params.private,
    params.id,
  ]);
  return result.affectedRows > 0;
};

export const updateArticleStatus = async (params) => {
  const [result] = await db.query(sql.UpdateArticleDeleted, [
    params.status,
    params.id,
  ]);
  return result.affectedRows > 0;
};

export const DeleteArticleById = async (data) => {
  const [result] = await db.query(sql.DeleteArticleById, [data.id]);
  return result.affectedRows > 0;
};

export const getDetailById = async (params) => {
  const id = Number(params.id);
  const [rows] = await db.query(sql.GetArticleByID, [id]);
  rows.forEach(handleCategoryAndTag);
  return rows[0];
};

export const getArticlePageGroupByCategory = async (params) => {
  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);
  const [[list, total]] = await db.query(sql.GetPagedArticleByCategory, [
    params.keyword,
    (pageNo - 1) * pageSize,
    pageSize,
    params.keyword,
  ]);
  list.forEach(handleCategoryAndTag);
  return {
    list,
    pageNo,
    pageSize,
    total: total[0].total,
  };
};

export const getArticlePageGroupByTag = async (params) => {
  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);
  const [[list, total]] = await db.query(sql.GetPagedArticleByTag, [
    params.keyword,
    (pageNo - 1) * pageSize,
    pageSize,
    params.keyword,
  ]);
  list.forEach(handleCategoryAndTag);
  return {
    list,
    pageNo,
    pageSize,
    total: total[0].total,
  };
};

export const create = async (data) => {};

export const update = async (data) => {};

// 发布文章
export const publishArticle = async (params) => {
  Object.assign(params, {
    create_time: new Date(),
  });
  return db.tx(async (conn) => {
    // 1. 插入文章
    const [articleRes] = await conn.query(sql.PublishArticle, [
      params.articleTitle,
      params.articleText,
      params.summary,
      params.authorId,
      params.poster,
      params.create_time,
    ]);
    const articleId = articleRes.insertId;
    console.log(articleRes);
    // 2. 处理分类
    const categoryIds = [];

    // 新分类
    if (params.newCategories) {
      for (const name of params.newCategories) {
        console.log("newCategories", name);
        const [res] = await conn.query(catsql.AddCategories, [name]);
        categoryIds.push(res.insertId);
        await conn.query(sql.AddArticleCategory, [articleId, res.insertId]);
      }
    }

    // 已有分类
    if (params.oldCategoryIds) {
      for (const id of params.oldCategoryIds) {
        console.log("oldCategoryIds", id);

        await conn.query(sql.AddArticleCategory, [articleId, id]);
        categoryIds.push(id);
      }
    }

    // 3. 处理标签
    const tagIds = [];
    for (const name of params.tags) {
      console.log("name", name);

      // 检查标签是否存在
      const [existing] = await conn.query(tagsql.CheckTag, [name]);
      let tagId;

      if (existing.length === 0) {
        const [res] = await conn.query(tagsql.AddTags, [name]);
        tagId = res.insertId;
      } else {
        tagId = existing[0].id;
      }

      await conn.query(sql.AddArticleTag, [articleId, tagId]);
      tagIds.push(tagId);
    }

    return { articleId, categoryIds, tagIds };
  });
};

// 更新文章
export const updateArticle = async (params) => {
  return db.tx(async (conn) => {
    // 1. 更新文章基本信息
    await conn.query(sql.UpdateArticle, [
      {
        article_name: params.articleTitle,
        article_text: params.articleText,
        poster: params.poster,
        summary: params.summary,
        private: params.private,
        update_time: new Date(),
      },
      params.id,
    ]);

    // 2. 处理标签
    if (params.deleteTagIDs) {
      for (const tagId of params.deleteTagIDs) {
        console.log("deleteTagIDs", tagId);

        await conn.query(sql.DeleteArticleTag, [params.id, tagId]);
      }
    }

    if (params.newTags) {
      for (const name of params.newTags) {
        console.log("newTags", name);

        const [existing] = await conn.query(tagsql.CheckTag, [name]);
        let tagId;

        if (existing.length === 0) {
          const [res] = await conn.query(tagsql.AddTags, [name]);
          tagId = res.insertId;
        } else {
          tagId = existing[0].id;
        }

        await conn.query(sql.AddArticleTag, [params.id, tagId]);
      }
    }

    // 3. 处理分类
    if (params.deleteCategoryIDs) {
      for (const catId of params.deleteCategoryIDs) {
        console.log("deleteCategoryIDs", catId);

        await conn.query(sql.DeleteArticleCategory, [params.id, catId]);
      }
    }

    if (params.newCategories) {
      for (const name of params.newCategories) {
        console.log("newCategories", name);

        const [existing] = await conn.query(catsql.CheckCategory, [name]);
        let catId;

        if (existing.length === 0) {
          const [res] = await conn.query(catsql.AddCategories, [name]);
          catId = res.insertId;
        } else {
          catId = existing[0].id;
        }

        await conn.query(sql.AddArticleCategory, [params.id, catId]);
      }
    }

    if (params.relatedCategoryIDs) {
      for (const catId of params.relatedCategoryIDs) {
        console.log("relatedCategoryIDs", catId);
        await conn.query(sql.AddArticleCategory, [params.id, catId]);
      }
    }

    return { success: true };
  });
};

/**
 *
 * @param {Obeject} item 单篇博客数据处理
 * @description 处理分类和标签信息
 */
function handleCategoryAndTag(item) {
  // 处理分类
  const categoryIDs = item.categoryIDs.split(" ").map((id) => +id);
  const categoryNames = item.categoryNames.split(" ");
  item.categories = categoryIDs.map(function (cateID, index) {
    return {
      id: cateID,
      categoryName: categoryNames[index],
    };
  });
  delete item.categoryIDs;
  delete item.categoryNames;
  // 处理标签
  const tagIDs = item.tagIDs.split(" ").map((id) => +id);
  const tagNames = item.tagNames.split(" ");
  item.tags = tagIDs.map(function (tagID, index) {
    return {
      id: tagID,
      tagName: tagNames[index],
    };
  });
  delete item.tagIDs;
  delete item.tagNames;
}
