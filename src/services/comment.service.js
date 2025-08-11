import db from "../utils/db.js";
import sql from "../sql/comment.js";
import replySql from "../sql/reply.js";

export const getCommentsByArticleId = async (params) => {
  console.log('getCommentsByArticleId params:', params)
  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);
  const sqlstring = params.id
    ? sql.GetCommentsByArticleID
    : sql.GetMessagesApproved;
  const sqlParams = params.id
    ? [Number(params.id), (pageNo - 1) * pageSize, pageSize, Number(params.id)]
    : [(pageNo - 1) * pageSize, pageSize];

  const [comments] = await db.query(sqlstring, sqlParams);
  // 注意 同步的 🙅
  // rows.forEach(async (item) => {
  //   const [result] = await db.query(replySql.QueryReplyByCommentID, [
  //     item.id,
  //     item.id,
  //   ]);
  //   item["replies"] = result;
  // });
  // 3. 如果没有评论，直接返回
  if (comments.length === 0) {
    return {
      list: [],
      total: 0,
    };
  }
  console.log('getCommentsByArticleId rows:', comments)
  // 4. 使用Promise.all并行获取所有回复
  try {
    // 方法1: 使用map + Promise.all（并行获取）
    await Promise.all(
      comments.map(async (comment) => {
        const [replies] = await db.query(replySql.QueryReplyByCommentID, [
          comment.id,
          comment.id, // 这里保留了原始代码的参数格式，如有重复可能需要调整
        ]);
        comment.replies = replies;
      })
    );

    /* 
    // 方法2: 使用for...of循环（顺序获取，适用于需要顺序执行的场景）
    for (const comment of comments) {
      const [replies] = await db.query(replySql.QueryReplyByCommentID, [
        comment.id,
        comment.id
      ]);
      comment.replies = replies;
    }
    */

    /* 
    // 方法3: 批量查询优化版（最佳性能方案）
    const commentIds = comments.map(c => c.id);
    const [allReplies] = await db.query(
      `SELECT * FROM replies WHERE comment_id IN (?)`, 
      [commentIds]
    );
    
    // 创建评论ID到回复列表的映射
    const repliesMap = new Map();
    allReplies.forEach(reply => {
      const commentId = reply.comment_id;
      if (!repliesMap.has(commentId)) {
        repliesMap.set(commentId, []);
      }
      repliesMap.get(commentId).push(reply);
    });
    
    // 分配回复到评论
    comments.forEach(comment => {
      comment.replies = repliesMap.get(comment.id) || [];
    });
    */
  } catch (error) {
    console.error("获取回复失败:", error);
    // 即使获取回复失败，也返回评论（不带回复）
    comments.forEach((comment) => {
      comment.replies = [];
    });
  }

  // 5. 返回最终结果
  return {
    list: comments,
    total: comments.length || 0,
  };
};

export const getMessagesApproved = async (pageNo, pageSize) => {
  const [rows] = await db.query(sql.GetMessagesApproved, [
    (pageNo - 1) * pageSize,
    pageSize,
  ]);
  return rows;
};

export const getRepliesByCommentId = async (commentId) => {
  const [rows] = await db.query(sql.QueryReplyByCommentID, [
    commentId,
    commentId,
  ]);
  return rows;
};

export const createComment = async (data) => {
  const params = Object.assign(data, {
    create_time: new Date(),
  });
  // XSS防护
  // if (params.content) {
  //     params.content = xss(params.content)
  // }
  const isComment = !!params.article_id;
  const wd = isComment ? "评论" : "留言";
  const [result] = await db.query({
    sql: sql.CreateComment,
    values: params,
  });
  // 成功
  // const mailOptions = {
  //     from: `"${config.blogName}" <${config.email.auth.user}>`,
  //     to: config.authorEmail,
  //     subject: `${config.blogName}《收到新的${wd}》`, // 主题
  //     html: `收到一条新的${wd}，请点击<a href="${config.siteURL}" style="font-size:18px">${config.blogName}</a>前往查看`
  // };
  // emailHandler.sendEmail(mailOptions).then(info => {
  //     console.log('通知邮件发送成功', info)
  // }, error => {
  //     console.log('通知邮件发送失败', error)
  // })
  return result;
};

export const getTotal = async () => {
  const [rows] = await db.query(sql.GetMsgsTotal);
  return rows.reduce((acc, item) => {
    return acc + item.total;
  }, 0);
};

export const get_not_approved = async (params) => {
  const [rows] = await db.query(
    params.type == 1
      ? sql.QueryCommentsNotApproved
      : sql.QueryMessagesNotApprovedsql
  );
  return rows;
};

export const page_not_approved = async (params) => {
  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);
  const sql =
    params.type == 1
      ? indexSQL.QueryNotApprovedPageComment
      : indexSQL.QueryNotApprovedPageMessage;
  const sqlParams = [(pageNo - 1) * pageSize, pageSize];
  const [[rows, total]] = db.query({ sql, values: sqlParams });
  return {
    list: rows,
    total: total ? total[0].total : 0,
  };
};

export const review = async (data) => {
  const [result] = await db.query(sql.UpdateApprovedByCommentID, [
    data.approved,
    data.id,
  ]);
  return result;
};

export const number_of_people = async () => {
  const [result] = await db.query(sql.QueryPeopleCountOfMessage);
  return result;
};

export const page_admin = async (params) => {
  const pageNo = Number(params.pageNo || 1);
  const pageSize = Number(params.pageSize || 10);
  const sqlStr =
    params.type == 1
      ? indexSQL.GetPageCommentAdmin
      : indexSQL.GetPageMessageAdmin;
  const [[list, total]] = await db.query({
    sql: sqlStr,
    values: [(pageNo - 1) * pageSize, pageSize],
  });
  return {
    list,
    total: total ? total[0].total : 0,
  };
};

export const update = async (data) => {
  const [result] = await db.query(sql.UpdateComment, [data, data.id]);
  return result;
};

export const dlt = async (data) => {
  const [result] = await db.query(sql.DeleteComment, [data.id]);
  return result;
};
