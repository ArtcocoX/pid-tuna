import zhCN from "../../locales/zh-CN.json";

const dict = zhCN as Record<string, string>;

export function t(key: string, fallback: string): string {
  return dict[key] ?? fallback;
}
