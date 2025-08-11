import wrapController from "./index.js";
import {
  getCommentsByArticleId,
  createComment,
  getMessagesApproved,
  getRepliesByCommentId,
  getTotal,
  get_not_approved,
  page_admin,
  number_of_people,
  page_not_approved,
  review,
  update,
  dlt   
} from "../services/comment.service.js";

export const getArticleComment = wrapController(async (req, res) => {
  return await getCommentsByArticleId({ ...req.params, ...req.query });
});

export const addComment = wrapController(async (req, res) => {
  return await createComment(req.body);
});

export const getMessApproved = wrapController(async (req, res) => {
  return await getMessagesApproved({ ...req.query, id: null });
});

export const getRepliesByComment = wrapController(async (req, res) => {
  return await getRepliesByCommentId(req.params.id);
});
export const getMessTotal = wrapController(async (req, res) => {
  return await getTotal();
});

export const getNotApproved = wrapController(async (req, res) => {
  return await get_not_approved(req.params);
})

export const getPageCommentAdmin = wrapController(async (req, res) => {
  return await page_admin(req.query);
});

export const getComSum = wrapController(async (req, res) => {
  return await number_of_people(req.query);
})

export const reviewCommit = wrapController(async (req, res) => {
  return await review(req.data);
});

export const getPageNotApproved = wrapController(async (req, res) => {
  return await page_not_approved(req.query);
}); 

export const UpdateComment = wrapController(async (req, res) => {
  return await update(req.data);
});

export const DeleteComment = wrapController(async (req, res) => {
  return await dlt(req.data);
});