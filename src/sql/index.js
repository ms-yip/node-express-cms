import * as article from './article.js';
import * as user from './user.js';
import * as comment from './comment.js';
import * as reply from './reply.js';
import * as tag from './tag.js';
import * as category from './category.js';
import * as banner from './banner.js';

export default {
  ...article,
  ...user,
  ...comment,
  ...reply,
  ...tag,
  ...category,
  ...banner
};