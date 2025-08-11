import db from "../utils/db.js";
import sql from "../sql/reply.js";

export const create = async (data) => {
  const params = Object.assign(data, {
        create_time: new Date(),
    })
    // XSS防护
    // if (params.content) {
    //     params.content = xss(params.content)
    // }
    const isComment = !!params.article_id
    const wd = isComment ? '评论' : '留言'
  const [rows] = await db.query(sql.AddReply, params);
  return rows;
} 

export const unComitApprove = async () => {
  const [rows] = await db.query(sql.GetReplyOfCommentWaitReview);
  return rows;
}  

export const unReplyApprove = async () => {
  const [rows] = await db.query(sql.GetReplyOfMsgWaitReview);
  return rows;
}    

export const pageUnApprove = async (params) => {
  const pageNo = Number(params.pageNo || 1);
    const pageSize = Number(params.pageSize || 10);
    const sql = params.type == 1 ? indexSQL.QueryUnreviewedCommentReplyPage : indexSQL.QueryUnreviewedMessageReplyPage
    const sqlParams = [(pageNo - 1) * pageSize, pageSize]
    
  const [[rows, total]] = await dbUtils.query({ sql, values: sqlParams })
  return {
    list: rows,
    total: total ? total[0].total : 0
    };
}

export const review = async (data) => {
  const params = Object.assign(data, {
    update_time: new Date(),
  });
  const [rows] = await dbUtils.query({ sql: indexSQL.UpdateApprovedByReplyID, values: [params.approved, params.id] })
  return rows;
}

