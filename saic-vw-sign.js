// 上汽大众自动签到（圈X）
const KEY = "saic_vw_sign";
if (typeof $request !== "undefined") {
  try {
    const data = { url: $request.url, headers: $request.headers, body: $request.body || "" };
    $persistentStore.write(JSON.stringify(data), KEY);
    $notify("上汽大众", "签到请求已保存", "以后自动签");
  } catch (e) {}
  $done();
} else {
  const raw = $persistentStore.read(KEY);
  if (!raw) { $notify("上汽大众签到", "还没保存请求", "先手动签一次"); $done(); }
  else {
    const d = JSON.parse(raw);
    $task.fetch({ url: d.url, method: "POST", headers: d.headers, body: d.body }).then(r => {
      $notify("上汽大众签到", "状态 " + r.statusCode, (r.body || "").slice(0, 120));
      $done();
    }, e => { $notify("上汽大众签到失败", "", String(e)); $done(); });
  }
}
