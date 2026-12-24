/** 站內連結與 public 檔案一律經過這裡，GitHub Pages 的子路徑才會正確。 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (path: string) => `${BASE_PATH}${path}`;
