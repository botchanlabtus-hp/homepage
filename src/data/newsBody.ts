/**
 * news.ts の body（簡易Markdown）をHTMLに変換する。
 * お知らせ詳細ページとトップページのポップアップで共用する。
 */
export function renderNewsBody(body: string): string {
  // 各行の先頭スペースを除去し、段落・リスト・強調をHTMLに変換
  const dedented = body
    .split("\n")
    .map((l) => l.trimStart())
    .join("\n");

  return dedented
    .trim()
    .split(/\n[ \t]*\n/)
    .map((block) => {
      const trimmed = block.trim();
      // 箇条書きブロック（- で始まる行が1つ以上）
      if (/^- /.test(trimmed)) {
        const items = trimmed
          .split("\n")
          .filter((l) => l.startsWith("- "))
          .map(
            (l) =>
              `<li>${l.slice(2).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</li>`
          )
          .join("");
        return `<ul>${items}</ul>`;
      }
      // 通常段落
      const inner = trimmed
        .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br>");
      return `<p>${inner}</p>`;
    })
    .join("\n");
}
