/** 站內連結與 public 檔案一律經過這裡，GitHub Pages 的子路徑才會正確。 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (path: string) => `${BASE_PATH}${path}`;

/** 對外聯絡信箱。留空時，整個「藏硯交流」區與選單連結會自動隱藏；務必填收得到信的地址。 */
export const EMAIL: string = "";

/** 網站的正式網址。換網域時只改這裡；搜尋引擎、sitemap 與分享縮圖都用它。 */
export const SITE_URL = "https://nibbles724bot.github.io/LakArt3.0";
export const OG_IMAGE = `${SITE_URL}/og.jpg`;
