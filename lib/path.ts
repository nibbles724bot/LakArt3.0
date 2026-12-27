/** 站內連結與 public 檔案一律經過這裡，GitHub Pages 的子路徑才會正確。 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (path: string) => `${BASE_PATH}${path}`;

export const EMAIL = "studio@qiannian-yanyun.art";

/** 分享預覽圖要用實際部署的網址，社群平台才抓得到。 */
const DEPLOY_URL =
  BASE_PATH ? `https://nibbles724bot.github.io${BASE_PATH}`
  : process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://lakarts.studio";
export const OG_IMAGE = `${DEPLOY_URL}/og.jpg`;
