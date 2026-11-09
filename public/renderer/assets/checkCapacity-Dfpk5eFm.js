import { aM as r, aN as t, a, a5 as s } from "./index-H5P69xwE.js";
async function c() {
  if (!window.__ONEFOLIO_SERVER__) return true;
  const {data} = await r();
  if (data.surplusStorage > 0) return true;
  t.$emit("stopUploadTask");
  throw new Error("存储空间不足，请先释放空间");
}
export { c };
