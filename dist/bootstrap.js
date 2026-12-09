(function () {
  "use strict";
  window.showLoadError = function (message) {
    const notice = document.getElementById("loadNotice");
    const text = document.getElementById("loadMessage");
    if (notice && text) {
      notice.hidden = false;
      notice.classList.add("load-error");
      text.textContent = message || "頁面未載入完整，請重新載入。";
    }
  };
  window.addEventListener("error", function (event) {
    if (event.target && event.target.tagName === "SCRIPT") {
      window.showLoadError("題庫檔案載入失敗，請連線後重新載入。");
    } else if (!document.body.dataset.ready) {
      window.showLoadError("頁面啟動失敗，請重新載入以更新題庫。");
    }
  }, true);
  document.getElementById("retryLoad").addEventListener("click", function () {
    const url = new URL(window.location.href);
    url.searchParams.set("reload", Date.now());
    window.location.replace(url.href);
  });
})();

