// 端末間の同期の接続先(Firebase)。ここに書くのは公開して問題ない識別子だけ。
// データは端末の中で同期コードを鍵に暗号化してから送るので、接続先からは中身を読めない。
// 未設定(null)のあいだは同期の欄に「準備中」と出る。設定の手順は docs/sync-setup.md。
window.HAITO_SYNC_CONFIG = { projectId: "haito-sync", apiKey: "AIzaSyDAHFYvslwfHcu6hXLQ31c7C4CcmIUabbE" };
// 例: window.HAITO_SYNC_CONFIG = { projectId: "haito-sync-xxxxx", apiKey: "AIza...", databaseId: "haito" };
// databaseId は Firestore のデータベースIDに名前を付けたときだけ書く(既定の (default) なら不要)

// 試し用のサイト(本番 uni-lab11.github.io 以外の github.io)では、同期を「読み込むだけ」にし、ランキングを止める。
// 本番と同じ接続先なので、試し用で同期コードを入れると本番の同期データを書き換えてしまうため。
// 画面の上に「試し用のサイトです」を出し、検索に載らないようにする。手元の点検(localhost)はそのまま。
(function () {
  var h = location.hostname;
  if (!/\.github\.io$/.test(h) || h === "uni-lab11.github.io") return;
  window.HAITO_STAGING = true;
  // 同期は「本番のデータを読み込むだけ」に使う(sync-core.js の pull。送る・自動の同期はしない)。ランキングは止める
  window.HAITO_PULL_CONFIG = window.HAITO_SYNC_CONFIG;
  window.HAITO_SYNC_CONFIG = null;
  var m = document.createElement("meta"); m.name = "robots"; m.content = "noindex,nofollow";
  document.head.appendChild(m);
  function bar() {
    var d = document.createElement("div");
    d.textContent = "試し用のサイトです(同期は読み込むだけ・ランキングは止めています)";
    d.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:99999;background:#b45309;color:#fff;font:600 12px/1.6 system-ui,sans-serif;text-align:center;padding:calc(env(safe-area-inset-top) + 2px) 8px 2px;pointer-events:none;opacity:.92";
    document.body.appendChild(d);
  }
  if (document.body) bar(); else document.addEventListener("DOMContentLoaded", bar);
})();
