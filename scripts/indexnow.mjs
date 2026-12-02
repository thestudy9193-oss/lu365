// 배포 후 실행: node scripts/indexnow.mjs [url ...]
// 인자가 없으면 sitemap.xml 의 전체 URL 을 네이버, 빙(IndexNow)에 갱신 알림한다.
// 키 파일 = public/112438629c4b455189097dc3a5194dd7.txt (네이버 가이드 indexnow-api-key)
const HOST = "ru1.kr";
const KEY = "112438629c4b455189097dc3a5194dd7";
const ENDPOINTS = ["https://searchadvisor.naver.com/indexnow", "https://api.indexnow.org/indexnow"];

let urls = process.argv.slice(2);
if (urls.length === 0) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls });
for (const endpoint of ENDPOINTS) {
  const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body });
  console.log(`${endpoint} -> ${res.status} (${urls.length}개)`);
}
