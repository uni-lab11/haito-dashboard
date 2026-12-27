// HAITO 買い増し候補の見張り(見本の表に入れておくスクリプト)
// 「見張り」シートを1時間ごとに見て、目標の株価以下になった銘柄を自分にメールで知らせます。
// 表もメールも、この表をコピーした人の Google アカウントの中だけで動きます。
// 列: A コード / B 今の株価(GOOGLEFINANCE) / C 判定 / D 目標の株価 / E 銘柄

// 表を開いたときに、上のメニューに「HAITO」を出す
function onOpen() {
  SpreadsheetApp.getUi().createMenu('HAITO')
    .addItem('見張りを始める', 'startWatch')
    .addItem('今すぐ確かめる', 'checkNow')
    .addSeparator()
    .addItem('見張りを止める', 'stopWatch')
    .addToUi();
}

function watchSheet_() {
  var ss = SpreadsheetApp.getActive();
  return ss.getSheetByName('見張り') || ss.getSheets()[0];
}

// 目標の株価以下になった銘柄を探し、まだ知らせていなければメールする
function checkHaito() {
  var rows = watchSheet_().getDataRange().getValues();
  var props = PropertiesService.getScriptProperties();
  var hits = [];
  for (var i = 1; i < rows.length; i++) {
    var code = String(rows[i][0]).trim(), price = Number(rows[i][1]), target = Number(rows[i][3]);
    if (!code || !(price > 0) || !(target > 0)) continue;
    var key = code + '@' + target;
    if (price <= target) {
      if (!props.getProperty(key)) { hits.push(code + ' ' + rows[i][4] + '  株価 ' + price + '円(目標 ' + target + '円以下)'); props.setProperty(key, '1'); }
    } else if (price > target * 1.03) {
      props.deleteProperty(key);  // 目標より3%以上戻ったら、次に下がったときにまた知らせる
    }
  }
  if (hits.length) MailApp.sendEmail(Session.getEffectiveUser().getEmail(), '買い増し候補が目標の株価に届きました',
    hits.join('\n') + '\n\n減配の予想などをHAITOで確かめてから買いましょう。\nhttps://uni-lab11.github.io/haito-dashboard/');
  return hits.length;
}

// メニュー「見張りを始める」: 1時間ごとの見張りを登録して、すぐに1回確かめる
function startWatch() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('checkHaito').timeBased().everyHours(1).create();
  var n = checkHaito();
  SpreadsheetApp.getUi().alert('見張りを始めました。1時間ごとに確かめて、目標の株価以下になった銘柄をメールで知らせます。' +
    (n ? '\n今届いている銘柄が ' + n + ' 件あり、メールを送りました。' : ''));
}

// 古い手順(Apps Script で setup を実行)と同じ動き
function setup() { startWatch(); }

function checkNow() {
  var n = checkHaito();
  SpreadsheetApp.getUi().alert(n ? '目標に届いた銘柄が ' + n + ' 件あり、メールを送りました。' : '新しく目標に届いた銘柄はありません(前に知らせた銘柄は、目標より3%以上戻ってから再び下がると知らせます)。');
}

function stopWatch() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  SpreadsheetApp.getUi().alert('見張りを止めました。また始めるときは、メニューの「見張りを始める」を押してください。');
}
