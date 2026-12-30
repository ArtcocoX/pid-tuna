import zhCN from "../../locales/zh-CN.json";

type Dict = Record<string, unknown>;
const dict = zhCN as Dict;

function getByPath(obj: Dict, path: string): string | undefined {
  let cur: unknown = obj;
  for (const part of path.split(".")) {
    if (!cur || typeof cur !== "object") return undefined;
    cur = (cur as Dict)[part];
  }
  return typeof cur === "string" ? cur : undefined;
}

export function t(key: string, fallback: string): string {
  return getByPath(dict, key) ?? fallback;
}
