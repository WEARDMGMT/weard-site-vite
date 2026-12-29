// WEARD's additions and corrections: [English, Simplified, Traditional].
const entries = [
  ["Management", "Management", "Management"],
  ["About Us", "关于我们", "關於我們"],
  ["Roster", "创作者阵容", "創作者名單"],
  ["Contact", "联系我们", "聯絡我們"],
  ["New", "全新", "全新"],
  ["Start a Campaign", "启动营销项目", "啟動行銷企劃"],
  ["Start Your Campaign", "开始您的营销项目", "開始您的行銷企劃"],
  ["Powered by", "技术支持：", "技術支援："],
  // Sentences with a name or number in them. More specific ones go first.
  ["combined followers across ${count} creators", "粉丝总数，来自 ${count} 位创作者", "粉絲總數，來自 ${count} 位創作者"],
  ["${total} combined followers across ${count} creators", "${count} 位创作者的全网粉丝总数达 ${total}", "${count} 位創作者的全網粉絲總數達 ${total}"],
  ["${name}: ${count} ${platform} followers. View profile", "${name}：${platform} 粉丝 ${count}。查看主页", "${name}：${platform} 粉絲 ${count}。查看主頁"],
  ["View ${name}'s WEARD profile", "查看 ${name} 的 WEARD 主页", "查看 ${name} 的 WEARD 主頁"],
  ["Add ${name} to your shortlist", "将 ${name} 加入候选名单", "將 ${name} 加入候選名單"],
  ["Remove ${name} from your shortlist", "将 ${name} 从候选名单移除", "將 ${name} 從候選名單移除"],
  ["Remove ${name}", "移除 ${name}", "移除 ${name}"],
  ["Enquire about all ${count}", "咨询全部 ${count} 位创作者", "查詢全部 ${count} 位創作者"],
  ["Enquire about ${name}", "咨询 ${name}", "查詢 ${name}"],
  ["Your shortlist · ${count}", "您的候选名单 · ${count}", "您的候選名單 · ${count}"],
  ["Showing ${count} creators.", "共显示 ${count} 位创作者。", "共顯示 ${count} 位創作者。"],
  ["Showing ${count} creator.", "共显示 ${count} 位创作者。", "共顯示 ${count} 位創作者。"],
  ["Filter creators (${count})", "筛选创作者（${count}）", "篩選創作者（${count}）"],
  ["Collab with ${name}", "与 ${name} 合作", "與 ${name} 合作"],
  ["why brands collab with ${name}", "品牌为何与 ${name} 合作", "品牌為何與 ${name} 合作"],
  ["Next: ${title}", "下一项：${title}", "下一項：${title}"],
  ["Back to ${title}", "返回：${title}", "返回：${title}"],
  ["Last updated: ${date}", "最后更新：${date}", "最後更新：${date}"],
];

export default {
  "zh-hans": Object.fromEntries(entries.map(([en, hans]) => [en, hans])),
  "zh-hant": Object.fromEntries(entries.map(([en, , hant]) => [en, hant])),
};
