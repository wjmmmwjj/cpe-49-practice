# CPE56 新版 C++ 練習（2027 年起適用）

提供官方新版 CPE56 的 56 題 UVa 英文原題全文、繁體中文教學、每行中文註解的簡單 C++14 解法及測資練習。
本機版的讀題、編輯、編譯與執行全部不需要網際網路。

官方清單：https://cpe.mcu.edu.tw/cpelist.php （2026-12-09 核對）

官方公告 2027 年起每次 CPE 有一題選自 CPE56，原 CPE49 選集停止使用。
兩份清單只有 UVa 272、10035、948、10189、10409 共 5 題相同，不能只新增 7 題。
本專案預設顯示新版 56 題；題目區的「題庫版本」可切回舊版 49 題，保留原有程式、完成紀錄與星號。
主進度只計算目前題庫；「全部紀錄（含舊版）」顯示所有保留下來的紀錄。
GitHub 倉庫與網站網址維持原名稱，避免網址改變導致瀏覽器紀錄分離。

## GitHub Pages 網站

- 網站：https://wjmmmwjj.github.io/cpe-49-practice/
- 原始碼：https://github.com/wjmmmwjj/cpe-49-practice

`.github/workflows/pages.yml` 會在 `main` 分支更新後驗證專案並發布 `dist/`。
倉庫的 Settings → Pages → Build and deployment 須選擇 GitHub Actions。

Pages 版提供全部題庫、中文教學、範例程式、C++ 編輯器、離線字典和瀏覽器內儲存。
GitHub Pages 不執行 Python 或 GCC，編譯請使用下方的 Windows 本機版。
網站的新網址有獨立的瀏覽器紀錄，不會自動取得你電腦上的學習紀錄。

GitHub 上傳內容不包含個人學習紀錄、歷史備份或編譯器執行檔。
新電腦的工具鏈配置方式見 [TOOLCHAIN.md](TOOLCHAIN.md)。

## 使用方式

雙擊「啟動CPE練習.bat」，自動開啟：

    http://127.0.0.1:8000/

頁面右上顯示「C++14 · GCC 6.3 · 離線」即表示本機編譯器已就緒。
再次執行批次檔會重啟同一資料夾的本機服務，沿用原本埠號以保留瀏覽器的程式、完成狀態與星號。
「載入範例」填入測資；「自動輸入」填入測資後編譯執行目前程式。
執行後會與該題預期輸出比對。瀏覽器與本機背景服務都需要保持開啟。
使用本題範例輸入時，結果相符會顯示綠色「正確」，不符顯示紅色「不正確」。
自訂測資顯示「未判定」；編譯或執行錯誤會另外標示。修改程式或測資後，需重新執行。

原本這台電腦的資料夾已包含 MinGW GCC 6.3.0；GitHub 下載版需另外配置工具鏈。
批次檔與伺服器只需要 Python 標準函式庫，啟動時不會安裝套件或下載編譯器。
移動或備份時，請保留完整 CPE 資料夾，包含隱藏的 .toolchain 資料夾。

若 8000 埠已被其他程式占用，啟動器會在 8001–8009 尋找可用埠並自動開啟。

## 題庫與介面

- 56 題直接顯示完整 UVa 原始英文題面，包括 Input、Output、Sample Input、Sample Output 與題面圖示
- 每題保留官方 CPE56 題號、分類與原始網址，可用 CPE 題號或 UVa 題號搜尋
- 每題標題下方顯示對應的 UVA 原始網址，點擊可在新分頁開啟（開啟外部網址需要網路）
- UVA 題面版型、Latin Modern 字體與全部題庫檔案均在本機
- 英文題目反白單一英文單字，即顯示繁體中文意思；支援大小寫、複數與時態，點別處或按 Esc 關閉
- 約 1.4 萬個離線詞條，加上約 1.6 萬個詞形索引；目前題庫畫面中的單字均有對應解釋
- 編輯 C++、自訂測資、載入簡單參考解法
- 56 題依建議練習難度由簡單到困難排列，題號仍保留；完成狀態與程式按題號保存
- 範例採一般陣列、索引迴圈與 if/else，每行中文註解直接寫在完整 C++ 程式內
- 「查看範例程式」移到完整解答，「複製範例程式（含註解）」可一次複製全份程式
- C++ 語法上色、行號、自動縮排、括號與引號配對；Tab／Shift+Tab 支援多行增減縮排
- Enter 延續縮排，左右大括號之間換行會建立內縮區塊；Ctrl+Z／Ctrl+Y 可復原與重做
- 自動儲存程式、測資、完成進度和上次題目
- 本機版將紀錄另存到「學習紀錄/目前紀錄.json」，更新前的版本保留在「學習紀錄/備份」；不同瀏覽器、Chrome 設定檔與本機埠號可讀取同一份紀錄
- 題目標題下顯示本機存檔狀態；可匯出 JSON 備份或合併備份（保留目前已有的程式），首次連接前也會保存瀏覽器原始紀錄
- 每題可按「☆ 標記不熟」加上黃色星號，再按一次取消；清單與手機選題同步顯示，離線自動儲存且與完成狀態分開
- 手機選題、3 小時計時及隱藏解答的練習模式
- 本機編譯器採 GCC 6.3.0、GNU C++14；執行最多 3 秒、單一行程 256 MiB、輸出 1 MiB
- 編譯與執行在各自的暫存資料夾；逾時會結束程式及其子行程

英文原文由 UVa 官方題目 PDF 擷取成可選取的網頁文字，題面中的圖示也會離線顯示。
此程式提供練習和範例輸出比對，正式考場的編譯選項、隱藏測資與判題限制仍以 CPE 官方為準。
頁面直接排出原文，沒有 PDF 閱讀器或外部題面跳轉。

線上網址提供題庫預覽；離線編譯請使用批次檔開啟的本機頁面。
網頁不再連線至外部編譯服務。

## 手動啟動

    py -3 offline_server.py --port 8000

編譯器位置：

    .toolchain/mingw64/bin/g++.exe

工具鏈來源是 MinGW-w64 專案提供的 GCC 6.3.0 x86_64 POSIX SEH rev2。
原始下載與雜湊紀錄在 .toolchain/README.txt。工具鏈不加入 Git 或網站發布檔案。

## 驗證

已在本機 GCC 6.3.0 驗證：

- 新版 56 題官方範例輸出全部相符
- 18 組新版邊界驗證，包含完整一天的回文時間、小排列的反等差檢查、閏年、負二進位、幾何座標與舊紀錄保留
- 14 組邊界與回歸測試
- 實際 HTTP 編譯、編譯錯誤、無限迴圈逾時、輸出上限
- 本機請求來源檢查
- 模擬無網路狀態下的 UI 編譯、切題、存檔及離線快取

伺服器啟動後，可重跑：

    node scripts/check-ui.mjs
    node scripts/check-dictionary.mjs
    node scripts/check-editor.mjs
    python scripts/check-offline-server.py
    python scripts/check-runner-recovery.py
    python scripts/check-progress.py
    node scripts/check-progress.mjs
    python scripts/check-cpe56-solutions.py
    python scripts/check-cpe56-solutions.py --regression
    python scripts/check-solutions.py
    python scripts/check-solutions.py --practice
    python scripts/check-solutions.py --regression

驗證腳本使用 requests 對本機服務送出請求；產品本身只使用 Python 標準函式庫。
如需重新下載 UVa 原始題面並更新離線全文，需要網路與 pymupdf：

    python scripts/fetch-cpe56.py
    python scripts/build-cpe56.py
    python scripts/build-statements.py

新版內容由 `scripts/cpe56-content.py` 維護，官方題號清單在 `scripts/cpe56-source.json`。
`scripts/legacy49-*.json` 是不含個人資料的舊題庫快照，供保留舊題與歷史紀錄使用。
Linux 可用 `python3 scripts/check-cpe56-solutions.py --native` 直接以本機 g++ 驗證；GitHub Actions 也會自動驗證。

PDF 文字參考快取只供維護檢查：

    python scripts/fetch-references.py

範例與回歸測試通過不代表通過官方所有隱藏測資。
題庫唯一資料來源是 dist/catalog.js。改版時請同步更新該檔案、index.html 與
service-worker.js 中的版本字串。

## 離線字典來源

dist/dictionary.js 由 ECDICT 的常用詞、題庫詞彙與補充的程式用語產生，轉為繁體中文。
原專案：https://github.com/skywind3000/ECDICT
授權檔案：dist/licenses/ECDICT-MIT.txt。
查字只在瀏覽器記憶體內完成，不送出文字或呼叫翻譯 API。

維護字典時使用 scripts/build-dictionary.py；此建置步驟需要 opencc-python-reimplemented，
以及暫存資料夾 cpe-ecdict 中的 ecdict.csv 和 LICENSE.txt。已產生的字典檔隨網站提供，
日常使用不需要上述套件、原始資料或網路。

官方題庫與環境：https://cpe.mcu.edu.tw/environment.php#starList

## 維護 C++ 編輯器

編輯器使用 CodeMirror 6，原始碼在 src/editor.js 與 src/editor-config.js。
修改後執行 npm ci 與 npm run build:editor，產生 dist/editor.js。
日常離線使用不需要 Node.js 或 npm；完整編輯器已隨網站附上。
套件授權紀錄位於 dist/licenses/CodeMirror-NOTICES.txt。

