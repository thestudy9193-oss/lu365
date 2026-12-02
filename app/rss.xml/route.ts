import { getAllColumns } from "@/lib/columns";
import { siteConfig } from "@/config/site";

/**
 * /rss.xml: 네이버 서치어드바이저 RSS 제출용 (새 칼럼 수집 속도↑).
 * 칼럼은 예약 발행되므로 요청 시 공개된 글만 싣는다.
 */
export const dynamic = "force-dynamic";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const url = siteConfig.seo.siteUrl;
  const columns = await getAllColumns();

  const items = columns
    .map((c) => {
      const link = `${url}/columns/${encodeURIComponent(c.slug)}`;
      const image = c.thumbnail ? `\n      <enclosure url="${esc(url + c.thumbnail)}" type="image/jpeg" length="0"/>` : "";
      return `    <item>
      <title>${esc(c.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${esc(c.summary)}</description>
      <category>${esc(c.category)}</category>
      <pubDate>${new Date(c.publishAt).toUTCString()}</pubDate>${image}
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${siteConfig.name} 건강 칼럼`)}</title>
    <link>${url}/columns</link>
    <atom:link href="${url}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>${esc(siteConfig.seo.defaultDescription)}</description>
    <language>ko</language>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
