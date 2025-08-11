import wrapController from "./index.js";
import {
  create,
  unComitApprove,
  unReplyApprove,
  pageUnApprove,
  review,
 } from "../services/reply.service.js";

export const addReply = wrapController(async (req, res) => {
  return await create(req.body);
})

export const getUnComitApprove = wrapController(async (req, res) => {
  return await unComitApprove();
})

export const getUnReplyApprove = wrapController(async (req, res) => {
  return await unReplyApprove();
})  

export const getPageUnApprove = wrapController(async (req, res) => {
  return await pageUnApprove(req.query);
})  

export const reviewReply = wrapController(async (req, res) => {
  return await review(req.data);
})