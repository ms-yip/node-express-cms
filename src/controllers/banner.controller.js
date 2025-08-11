import wrapController from "./index.js";
import { getPcBanner, getWebappBanner} from "../services/banner.service.js";



export const getPcBanners = wrapController(async (req, res) => {
  return await getPcBanner();
});
export const getWebappBanners = wrapController(async (req, res) => {
  return await getWebappBanner();
});
