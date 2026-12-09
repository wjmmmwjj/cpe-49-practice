import fs from 'node:fs';
import vm from 'node:vm';

// These are complete beginner-oriented programs, with notes inside the C++ source.
const R = String.raw;
const solutions = {};
function program(body, globals = '') {
  return '#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\n'
    + 'using namespace std; // 後面可以直接使用標準函式名稱\n'
    + (globals ? globals.trim() + '\n' : '')
    + 'int main() { // 程式從這裡開始執行\n'
    + body.replace(/^\n/, '').trimEnd() + '\n    return 0; // 正常結束程式\n} // main 函式結束\n';
}

solutions[100] = program(R`
    int a, b; // a、b 保存原始輸入，輸出時不能交換順序
    while(cin >> a >> b) { // 每次讀兩個端點，讀到 EOF 就結束
        int f = 0; // f 保存目前找到的最大序列長度
        for(int i = min(a,b); i <= max(a,b); i++) { // 檢查範圍內每個起點
            long long c = i; // c 是目前數字，long long 可容納乘 3 後的較大數值
            int sum = 1; // 起點自己也算一個數，所以長度從 1 開始
            while(c != 1) { // 還沒變成 1 就繼續套規則
                if(c % 2 == 0) { // 除以 2 的餘數是 0，表示 c 是偶數
                    c = c / 2; // 偶數除以 2
                } else { // c 是奇數時執行這裡
                    c = 3 * c + 1; // 奇數乘以 3 再加 1
                } // 完成這一次數字轉換
                sum++; // 每產生一個新數字，序列長度加 1
            } // c 已經是 1，這個起點的序列計算完畢
            f = max(f,sum); // 在舊最大值和這次長度之間取較大值
        } // 全部起點都檢查完畢
        cout << a << " " << b << " " << f << "\n"; // 印原始端點和最大長度
    } // 繼續讀下一組端點
`);

solutions[118] = program(R`
    int X, Y; // X、Y 是地圖右上角座標
    cin >> X >> Y; // 讀入地圖邊界，左下角固定是 0、0
    bool scent[51][51] = {}; // scent[x][y] 記錄這個格子是否有香味
    int dx[4] = {0,1,0,-1}; // 北、東、南、西移動時 x 的變化
    int dy[4] = {1,0,-1,0}; // 北、東、南、西移動時 y 的變化
    string dir = "NESW", cmd; // dir 的位置 0、1、2、3 對應四個方向
    int x, y; // 機器人目前座標
    char face; // 輸入給的方向字母
    while(cin >> x >> y >> face >> cmd) { // 每次讀一台機器人和它的指令
        int d = 0; // d 保存目前方向的編號
        while(dir[d] != face) { // 找到輸入方向在 NESW 中的位置
            d++; // 換下一個方向繼續比對
        } // 已找到方向編號
        bool lost = false; // 一開始機器人還沒有消失
        for(int i = 0; i < (int)cmd.size(); i++) { // 按順序處理每個指令
            if(cmd[i] == 'L') { // L 表示左轉
                d = (d + 3) % 4; // 左轉等於方向編號減 1，再回到 0 到 3
            } else if(cmd[i] == 'R') { // R 表示右轉
                d = (d + 1) % 4; // 右轉等於方向編號加 1
            } else { // 剩下的 F 表示向前走
                int nx = x + dx[d], ny = y + dy[d]; // 先算下一格，還不要改目前位置
                if(nx < 0 || nx > X || ny < 0 || ny > Y) { // 下一格在地圖外
                    if(!scent[x][y]) { // 這格沒有香味保護時才會消失
                        scent[x][y] = true; // 在消失前的格子留下香味
                        lost = true; // 記錄這台機器人已經 LOST
                        break; // 消失後不再執行剩下的指令
                    } // 有香味時忽略這次危險的 F
                } else { // 下一格在地圖裡，可以移動
                    x = nx; // 更新 x 座標
                    y = ny; // 更新 y 座標
                } // 完成一次前進判斷
            } // 完成一個指令
        } // 所有指令處理完畢，或機器人已消失
        cout << x << " " << y << " " << dir[d]; // 先印最後座標和方向
        if(lost) { // 只有真的消失才加上 LOST
            cout << " LOST"; // LOST 前面要有一個空格
        } // 完成消失標記
        cout << "\n"; // 每台機器人的答案換一行
    } // 繼續讀下一台機器人
`);

solutions[272] = program(R`
    char c; // c 保存目前讀到的一個字元
    bool left = true; // 第一個雙引號要換成左引號
    while(cin.get(c)) { // 逐字讀取，空格和換行也會讀進來
        if(c == '"') { // 只轉換雙引號
            if(left) { // 目前應該輸出左引號
                cout << char(96) << char(96); // ASCII 96 是反引號，印兩個
            } else { // 目前應該輸出右引號
                cout << "''"; // 右引號使用兩個單引號
            } // 完成一次引號替換
            left = !left; // 下一個引號換成相反方向
        } else { // 不是雙引號的字元
            cout << c; // 包括空格和換行，全部照原樣印出
        } // 完成這個字元的處理
    } // 一直讀到 EOF
`);

solutions[299] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    while(t--) { // 每次處理一組列車
        int n, a[55], sum = 0; // a 保存車廂順序，sum 記交換次數
        cin >> n; // 讀入車廂數
        for(int i = 0; i < n; i++) { // 逐一讀入 n 節車廂
            cin >> a[i]; // 第 i 節車廂編號放進陣列
        } // 車廂讀取完畢
        for(int i = 0; i < n; i++) { // 泡沫排序，每輪把較大值往後移
            for(int j = 0; j < n-1-i; j++) { // 比較尚未排好的相鄰兩節
                if(a[j] > a[j+1]) { // 左邊比右邊大，就需要交換
                    int temp = a[j]; // 暫存左邊車廂
                    a[j] = a[j+1]; // 把右邊較小車廂放到左邊
                    a[j+1] = temp; // 把暫存的較大車廂放到右邊
                    sum++; // 每次相鄰交換計一次
                } // 完成這對車廂的比較
            } // 這一輪最大車廂已移到後面
        } // 全部車廂已排好
        cout << "Optimal train swapping takes " << sum << " swaps.\n"; // 印指定句型
    } // 繼續下一組
`);

solutions[490] = program(R`
    string a[105]; // 一般字串陣列，保存最多 100 行原文
    int n = 0, width = 0; // n 是總行數，width 是最長行的字數
    while(getline(cin,a[n])) { // 每次讀一整行，保留行內空格
        width = max(width,(int)a[n].size()); // 更新最長行長度
        n++; // 已讀入的行數加 1
    } // 原文全部讀完
    for(int c = 0; c < width; c++) { // 原文的每一欄會成為新的一行
        for(int r = n-1; r >= 0; r--) { // 由原文最後一行往第一行讀
            if(c < (int)a[r].size()) { // 這行有第 c 個字元
                cout << a[r][c]; // 印這個位置的字元
            } else { // 這行比較短，沒有第 c 個字元
                cout << ' '; // 補空格，讓旋轉位置對齊
            } // 完成一個字元位置
        } // 這一欄已全部輸出
        cout << "\n"; // 換到旋轉後的下一行
    } // 旋轉輸出完畢
`);

solutions[948] = program(R`
    int f[50] = {1,2}; // Fibonacci 陣列，使用 1、2、3、5、8 這個版本
    for(int i = 2; i < 45; i++) { // 提前產生足夠的 Fibonacci 數
        f[i] = f[i-1] + f[i-2]; // 每項等於前面兩項相加
    } // 數列準備完成，前 45 項可存進 int
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    while(t--) { // 每次轉換一個正整數
        int n; // n 是目前尚未拆完的數值
        cin >> n; // 讀取要轉換的整數
        cout << n << " = "; // 先印原始整數和等號
        bool start = false; // 還沒印第一個 1，先略過前導 0
        for(int i = 44; i >= 0; i--) { // 從最大 Fibonacci 數往小的看
            if(f[i] <= n) { // 這個 Fibonacci 數放得進剩餘數值
                cout << '1'; // 使用這個 Fibonacci 數，所以印 1
                n = n - f[i]; // 扣掉已使用的數
                start = true; // 已開始輸出位元字串
            } else if(start) { // 放不進去，但已印過第一個 1
                cout << '0'; // 這個位置不使用，補一個 0
            } // 尚未開始時不印前導 0
        } // 所有 Fibonacci 位數處理完畢
        cout << " (fib)\n"; // 印指定後綴並換行
    } // 繼續下一筆
`);

solutions[10008] = program(R`
    int n, count[26] = {}; // count[0] 到 count[25] 記錄 A 到 Z 的次數
    cin >> n; // 讀取接下來有幾行文字
    string s; // s 保存目前的一整行文字
    getline(cin,s); // 吃掉 n 後面剩下的換行
    for(int i = 0; i < n; i++) { // 依序處理 n 行
        getline(cin,s); // 讀一整行，空格也保留
        for(int j = 0; j < (int)s.size(); j++) { // 檢查這行每個字元
            char c = toupper((unsigned char)s[j]); // 小寫先轉大寫
            if(c >= 'A' && c <= 'Z') { // 只統計英文字母
                count[c-'A']++; // 把字母換成 0 到 25 的索引後加 1
            } // 其他標點或空白不計算
        } // 這一行統計完畢
    } // 全部文字統計完畢
    for(int i = 0; i < 26; i++) { // 最多輸出 26 種字母
        int best = 0; // best 是本輪出現次數最多的字母索引
        for(int j = 1; j < 26; j++) { // 從 A 到 Z 比較次數
            if(count[j] > count[best]) { // 只有嚴格較多才替換，同次數保留較早字母
                best = j; // 更新本輪要輸出的字母
            } // 完成這個字母的比較
        } // 找到尚未輸出的最高頻字母
        if(count[best] == 0) { // 剩下的字母都沒出現
            break; // 不必再輸出
        } // 仍有字母才往下處理
        cout << char('A'+best) << " " << count[best] << "\n"; // 印字母和次數
        count[best] = 0; // 這個字母已輸出，清成 0 避免重複印
    } // 統計結果輸出完畢
`);

solutions[10019] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    while(t--) { // 一次處理一個整數
        int n; // n 保存題目給的十進位整數
        cin >> n; // 讀入 n
        int x = n, b1 = 0, b2 = 0; // b1、b2 是兩種表示法的 1 數量
        while(x > 0) { // 計算整數本身的二進位 1 數
            b1 = b1 + x % 2; // 除以 2 的餘數是目前最低位元
            x = x / 2; // 去掉已經計算的最低位元
        } // 第一種計算完畢
        while(n > 0) { // 第二種要逐一處理原數的十進位數字
            int digit = n % 10; // 取出最後一個十進位數字
            while(digit > 0) { // 統計這個數字二進位裡的 1
                b2 = b2 + digit % 2; // 這一位是 1 就加到 b2
                digit = digit / 2; // 移到這個數字的下一位元
            } // 這一個十進位數字處理完畢
            n = n / 10; // 去掉原數的最後一個十進位數字
        } // 全部十進位數字處理完畢
        cout << b1 << " " << b2 << "\n"; // 只印兩個計數，不加 Case
    } // 繼續下一組
`);

solutions[10035] = program(R`
    long long a, b; // 用整數保存兩個加數
    while(cin >> a >> b) { // 一直讀到 EOF
        if(a == 0 && b == 0) { // 0 0 是結束標記
            break; // 這組不需輸出
        } // 其他數字繼續計算
        int carry = 0, count = 0; // carry 是上一欄進位，count 是總進位次數
        while(a > 0 || b > 0) { // 只要任一加數還有數字就繼續
            int sum = a % 10 + b % 10 + carry; // 個位數加上前一次進位
            carry = sum / 10; // 總和至少 10 才會得到進位 1
            count = count + carry; // 有進位就把次數加 1
            a = a / 10; // 去掉 a 已處理的個位數
            b = b / 10; // 去掉 b 已處理的個位數
        } // 全部欄位處理完畢
        if(count == 0) { // 沒有任何一次進位
            cout << "No carry operation.\n"; // 印無進位句型
        } else if(count == 1) { // 恰好只有一次
            cout << "1 carry operation.\n"; // 一次使用單數 operation
        } else { // 兩次以上
            cout << count << " carry operations.\n"; // 多次使用複數 operations
        } // 完成這一組輸出
    } // 繼續讀下一組
`);

solutions[10038] = program(R`
    int n; // n 是一組數列的長度
    while(cin >> n) { // 每筆先讀 n，直到 EOF
        int a[3005]; // 一般陣列，保存最多 3000 個數
        bool seen[3005] = {}; // seen[d] 表示差值 d 是否出現過
        for(int i = 0; i < n; i++) { // 讀入所有數字
            cin >> a[i]; // 第 i 個數放在 a[i]
        } // 讀取完成
        bool ok = true; // 先假設數列符合 Jolly
        for(int i = 1; i < n; i++) { // 檢查每一對相鄰數
            long long d = abs((long long)a[i]-a[i-1]); // 用較大整數算差的絕對值
            if(d < 1 || d >= n) { // 差值必須落在 1 到 n-1
                ok = false; // 超出範圍就不符合
            } else if(seen[d]) { // 合法範圍內但已經出現過
                ok = false; // 重複差值也不符合
            } else { // 第一次出現的合法差值
                seen[d] = true; // 記錄這個差值
            } // 完成這一對檢查
        } // 全部相鄰差檢查完畢
        if(ok) { // n-1 個差值都合法且不重複
            cout << "Jolly\n"; // 印符合結果
        } else { // 至少一個差值不符合
            cout << "Not jolly\n"; // 注意小寫 j，沒有句點
        } // 完成結果輸出
    } // 繼續下一筆
`);

solutions[10041] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    while(t--) { // 每次處理一群親戚
        int n, a[505]; // n 是親戚數，a 保存門牌
        cin >> n; // 讀入親戚數
        for(int i = 0; i < n; i++) { // 逐一讀取門牌
            cin >> a[i]; // 存在一般陣列裡
        } // 門牌全部讀完
        sort(a,a+n); // 將前 n 個門牌由小到大排列
        int middle = a[n/2], sum = 0; // 選中位數，sum 累計距離
        for(int i = 0; i < n; i++) { // 計算每個親戚到中位數的距離
            sum = sum + abs(a[i]-middle); // 絕對值就是兩個門牌的距離
        } // 距離加總完畢
        cout << sum << "\n"; // 印最小距離和
    } // 繼續下一組
`);

solutions[10050] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    while(t--) { // 每次處理一次罷工情況
        int n, p; // n 是天數，p 是政黨數
        cin >> n >> p; // 讀入天數和政黨數
        bool strike[3655] = {}; // strike[d] 記錄第 d 天是否有政黨罷工
        for(int i = 0; i < p; i++) { // 逐一處理各政黨
            int h; // h 是這個政黨的罷工週期
            cin >> h; // 讀入週期
            for(int d = h; d <= n; d = d+h) { // 第 h、2h、3h 天都罷工
                strike[d] = true; // 同一天被標記多次仍只是一個 true
            } // 這個政黨標記完成
        } // 全部政黨標記完畢
        int sum = 0; // sum 保存損失工作日數
        for(int d = 1; d <= n; d++) { // 檢查第 1 天到第 n 天
            if(strike[d] && d % 7 != 6 && d % 7 != 0) { // 排除星期五與星期六
                sum++; // 合法工作日受到罷工影響，計一次
            } // 完成這一天的檢查
        } // 所有日期計算完畢
        cout << sum << "\n"; // 印工作日損失數
    } // 繼續下一組
`);

solutions[10055] = program(R`
    long long a, b; // 人數可能很大，所以使用 long long
    while(cin >> a >> b) { // 每次讀兩支軍隊人數，直到 EOF
        if(a >= b) { // a 比較大或相等
            cout << a-b << "\n"; // 大數減小數，答案不會是負數
        } else { // b 比較大
            cout << b-a << "\n"; // 改用 b 減 a
        } // 完成這一組輸出
    } // 繼續下一組
`);

solutions[10056] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    cout << fixed << setprecision(4); // 所有機率固定印四位小數
    while(t--) { // 一次處理一組玩家
        int n, i; // n 是玩家數，i 是指定玩家的編號
        double p; // p 是每次抽中的機率
        cin >> n >> p >> i; // 按 n、p、i 的順序讀取
        double answer = 0; // 若 p 是 0，答案直接保持 0
        if(p > 0) { // 有機會抽中才使用機率公式
            double q = 1-p, total = 0, chance = 1; // q 是失敗機率，chance 先從 q 的 0 次方開始
            for(int j = 0; j < n; j++) { // 把一輪中各玩家的相對勝率全部加起來
                total = total + chance; // 累計 1、q、q 的平方，一直到 q 的 n-1 次方
                chance = chance*q; // 下一個玩家前面會多一人失敗，所以再乘 q
            } // total 就是所有玩家的相對勝率總和
            answer = pow(q,i-1)/total; // 第 i 人的相對勝率除以總和，即最終勝率
        } // 完成機率計算
        cout << answer << "\n"; // 印指定玩家的勝率
    } // 繼續下一組
`);

solutions[10057] = program(R`
    int n; // n 是資料個數
    while(cin >> n) { // 每組先讀 n，直到 EOF
        static int a[1000005]; // 一般整數陣列，static 避免放在較小的堆疊
        for(int i = 0; i < n; i++) { // 讀入 n 個整數
            cin >> a[i]; // 第 i 個資料放入 a[i]
        } // 資料讀完
        sort(a,a+n); // 排序後才能找中位數
        int low = a[(n-1)/2], high = a[n/2]; // 奇數 n 時相同，偶數 n 時是兩個中間值
        int count = 0; // 計算原資料中有幾個元素可當最佳位置
        for(int i = 0; i < n; i++) { // 掃過每個輸入元素
            if(a[i] >= low && a[i] <= high) { // 在兩中位數之間都能使距離和最小
                count++; // 這個輸入元素符合，計入第二項
            } // 完成一個元素的檢查
        } // 元素數統計完畢
        cout << low << " " << count << " " << high-low+1 << "\n"; // 最小 A、元素數、整數 A 個數
    } // 繼續下一組
`);

solutions[10062] = program(R`
    string s; // 每次保存一整行文字
    bool first = true; // 用來控制不同組結果中間的空行
    while(getline(cin,s)) { // 每行獨立計數，一直讀到 EOF
        int count[128] = {}; // 這一行重新把所有 ASCII 計數歸零
        for(int i = 0; i < (int)s.size(); i++) { // 逐一處理本行字元
            count[(unsigned char)s[i]]++; // 用字元的 ASCII 碼當陣列索引
        } // 本行次數統計完畢
        if(!first) { // 第二組之後，需要先印空白行
            cout << "\n"; // 不同輸入行的結果用空行隔開
        } // 第一組前不印空行
        first = false; // 後續都不再是第一組
        for(int frequency = 1; frequency <= (int)s.size(); frequency++) { // 頻率由小到大
            for(int c = 127; c >= 32; c--) { // 相同頻率時 ASCII 碼由大到小
                if(count[c] == frequency) { // 只輸出正好等於本輪頻率的字元
                    cout << c << " " << count[c] << "\n"; // 印 ASCII 碼和次數
                } // 完成這個字元的比較
            } // 這個頻率的字元全部輸出
        } // 本行結果輸出完成
    } // 繼續下一行文字
`);

solutions[10071] = program(R`
    long long v, t; // v 是速度，t 是時間，使用較大整數保存乘積
    while(cin >> v >> t) { // 每次讀一組速度和時間，直到 EOF
        cout << 2*v*t << "\n"; // 依題目關係，2t 時間的位移是 2*v*t
    } // 繼續下一筆
`);

solutions[10093] = program(R`
    string s; // 用字串保存整個數字，避免數值太大
    while(cin >> s) { // 每筆讀一個數字字串，直到 EOF
        int sum = 0, largest = 0; // sum 是各位值總和，largest 是最大位數值
        for(int i = 0; i < (int)s.size(); i++) { // 檢查每一個字元
            char c = s[i]; // 取出目前字元
            int value; // value 保存這一位的數值
            if(c >= '0' && c <= '9') { // 十進位數字字元
                value = c-'0'; // 轉成 0 到 9
            } else if(c >= 'A' && c <= 'Z') { // 大寫字母
                value = c-'A'+10; // 轉成 10 到 35
            } else if(c >= 'a' && c <= 'z') { // 小寫字母
                value = c-'a'+36; // 轉成 36 到 61
            } else { // 例如數字前面的正負號
                continue; // 跳過符號，不納入數字總和
            } // 已得到這一位的數值
            sum = sum + value; // 累加各位的數值
            largest = max(largest,value); // 更新最大的位數值
        } // 全部位數處理完畢
        int base = max(2,largest+1); // 底數至少是 2，且必須大於最大位數值
        while(base <= 62 && sum % (base-1) != 0) { // 各位和需能被 base-1 整除
            base++; // 不符合就測試下一個底數
        } // 找到第一個可用底數，或已超過 62
        if(base <= 62) { // 題目允許的底數內找到答案
            cout << base << "\n"; // 印最小可用底數
        } else { // 2 到 62 都沒有答案
            cout << "such number is impossible!\n"; // 印題目指定訊息
        } // 完成本筆輸出
    } // 繼續下一筆
`);

solutions[10101] = program(R`
    long long n; // n 保存可能很大的輸入整數
    int number = 0; // number 是案例編號
    while(cin >> n) { // 一直讀到 EOF
        number++; // 每筆資料的案例編號加 1
        cout << setw(4) << number << "."; // 案例編號寬度 4，右邊接句點
        if(n == 0) { // 數字 0 沒有單位可拆
            cout << " 0"; // 直接輸出空格和 0
        } else { // 非零數字交給單位拆分函式
            show(n); // 由大到小輸出 Bangla 單位
        } // 這個數字已輸出
        cout << "\n"; // 每筆答案換行
    } // 繼續下一筆
`, R`
void show(long long n) { // 把 n 拆成 Bangla 數字，過大的 kuti 用同一函式再拆
    if(n >= 10000000) { // 一個 kuti 是 10000000
        show(n/10000000); // 先輸出 kuti 前面的高位，必要時可再出現 kuti
        cout << " kuti"; // 高位數字後面加單位
        n = n % 10000000; // 只留下不足一個 kuti 的餘數
    } // kuti 部分處理完畢
    if(n >= 100000) { // 一個 lakh 是 100000
        cout << " " << n/100000 << " lakh"; // 印 lakh 的個數
        n = n % 100000; // 去掉已印的 lakh
    } // lakh 部分處理完畢
    if(n >= 1000) { // 一個 hajar 是 1000
        cout << " " << n/1000 << " hajar"; // 印 hajar 的個數
        n = n % 1000; // 去掉已印的 hajar
    } // hajar 部分處理完畢
    if(n >= 100) { // 一個 shata 是 100
        cout << " " << n/100 << " shata"; // 印 shata 的個數
        n = n % 100; // 去掉已印的 shata
    } // shata 部分處理完畢
    if(n > 0) { // 剩下不足 100 的非零數字
        cout << " " << n; // 最後的數字不需要單位
    } // 不印多餘的零
} // show 函式結束
`);

solutions[10170] = program(R`
    long long s, d; // s 是第一團人數，d 是目標日，兩者用 long long
    while(cin >> s >> d) { // 每次讀一組，直到 EOF
        long long left = s, right = s; // 目標團體人數的搜尋範圍
        while((right-s+1)*(s+right)/2 < d) { // 累計入住天數還沒到第 d 天
            right = right*2; // 上界加倍，很快就能包含答案
        } // 答案一定在 left 和 right 之間
        while(left < right) { // 用二分搜尋找第一個累計天數足夠的人數
            long long middle = (left+right)/2; // 取搜尋範圍中間值
            long long days = (middle-s+1)*(s+middle)/2; // s 加到 middle 的等差級數和
            if(days >= d) { // 這一團結束時已達目標日
                right = middle; // 答案可能就是它，也可能更小
            } else { // 這一團結束時仍未達目標日
                left = middle+1; // 答案一定在後面更大的團體
            } // 完成一次範圍縮小
        } // left 等於 right，就是目標團體人數
        cout << left << "\n"; // 印第 d 天入住團體的人數
    } // 繼續下一筆
`);

solutions[10189] = program(R`
    int n, m, number = 0; // n 是列數，m 是欄數，number 是地圖編號
    while(cin >> n >> m) { // 先讀地圖大小
        if(n == 0 && m == 0) { // 0 0 表示結束
            break; // 不處理這組
        } // 其他尺寸都要讀入地圖
        char a[105][105]; // 一般二維陣列，保存最多 100×100 地圖
        for(int i = 0; i < n; i++) { // 依序讀每一列
            cin >> a[i]; // 每列是一串不含空格的字元
        } // 地圖讀取完畢
        if(number > 0) { // 第二張起要在前面留空行
            cout << "\n"; // 分隔兩張地圖
        } // 第一張前面不留空行
        number++; // 地圖編號加 1
        cout << "Field #" << number << ":\n"; // 印地圖標題
        for(int i = 0; i < n; i++) { // 從上往下處理每列
            for(int j = 0; j < m; j++) { // 從左往右處理每格
                if(a[i][j] == '*') { // 地雷格不用計算數字
                    cout << '*'; // 地雷照原樣輸出
                } else { // 空格需要檢查周圍八格
                    int count = 0; // count 是附近地雷數
                    for(int x = i-1; x <= i+1; x++) { // 檢查上一列到下一列
                        for(int y = j-1; y <= j+1; y++) { // 檢查左邊到右邊
                            if(x >= 0 && x < n && y >= 0 && y < m) { // 先確認沒有超出地圖
                                if(a[x][y] == '*') { // 這個鄰近格是地雷
                                    count++; // 附近地雷數加 1
                                } // 空格本身不是雷，因此不會被算進去
                            } // 地圖外的位置直接略過
                        } // 一列鄰近格檢查完成
                    } // 附近所有格子檢查完成
                    cout << count; // 印這個空格附近的地雷數
                } // 目前這格輸出完成
            } // 本列全部輸出完畢
            cout << "\n"; // 每一列結束換行
        } // 本張地圖輸出完畢
    } // 繼續讀下一張
`);

solutions[10190] = program(R`
    long long n, m; // n 是起始數字，m 是除數
    while(cin >> n >> m) { // 每次讀兩個數，直到 EOF
        long long a[70]; // 一般陣列，保存每一步的除法序列
        int count = 0; // count 是目前序列長度
        bool ok = true; // 先假設可以除到 1
        if(n < 2 || m < 2) { // 起始數和除數都必須至少是 2
            ok = false; // 這種情況不能產生合法序列
        } else { // 合法除數才開始做除法
            long long x = n; // 用 x 計算，保留原始 n
            while(x > 1) { // 還沒到 1 就繼續檢查
                a[count] = x; // 保存目前序列中的數
                count++; // 序列長度增加
                if(x % m != 0) { // 目前值不能被 m 整除
                    ok = false; // 這個序列失敗
                    break; // 不必繼續除
                } // 可以整除才繼續
                x = x/m; // 取得序列下一個數
            } // 到達 1 或已失敗
            a[count] = 1; // 合法序列最後要印 1
            count++; // 把最後的 1 算進長度
        } // 完成合法性判斷
        if(!ok) { // 任一步驟不合法
            cout << "Boring!\n"; // 印指定失敗訊息
        } else { // 序列可整除到 1
            for(int i = 0; i < count; i++) { // 依保存順序輸出
                if(i > 0) { // 第一個數字前不印空格
                    cout << " "; // 後續數字前放一個空格
                } // 空格處理完畢
                cout << a[i]; // 印第 i 個序列數
            } // 序列輸出完畢
            cout << "\n"; // 每筆答案換行
        } // 完成本筆輸出
    } // 繼續下一組
`);

solutions[10193] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    for(int k = 1; k <= t; k++) { // 案例編號從 1 開始
        string a, b; // 用字串讀取兩個二進位數
        cin >> a >> b; // 讀入一對二進位字串
        int x = 0, y = 0; // x、y 保存轉成十進位後的整數
        for(int i = 0; i < (int)a.size(); i++) { // 從左到右處理第一個字串
            x = x*2 + a[i]-'0'; // 原值乘 2，再加目前這個二進位數字
        } // 第一個數轉換完成
        for(int i = 0; i < (int)b.size(); i++) { // 從左到右處理第二個字串
            y = y*2 + b[i]-'0'; // 以相同方式轉成整數
        } // 第二個數轉換完成
        while(y != 0) { // Euclid 演算法：除數不是 0 就繼續
            int r = x % y; // 保存 x 除以 y 的餘數
            x = y; // 舊除數變成新的被除數
            y = r; // 餘數變成新的除數
        } // x 就是兩數的最大公因數
        cout << "Pair #" << k << ": "; // 先印案例前綴
        if(x > 1) { // 有大於 1 的共同因數
            cout << "All you need is love!\n"; // 印成功句型
        } else { // 兩數沒有大於 1 的共同因數
            cout << "Love is not all you need!\n"; // 印失敗句型
        } // 完成本組輸出
    } // 繼續下一組
`);

solutions[10221] = program(R`
    double h, angle; // h 是高度，angle 是輸入角度
    string unit; // unit 是 deg 或 min
    double pi = acos(-1); // pi 保存圓周率
    cout << fixed << setprecision(6); // 固定印小數點後六位
    while(cin >> h >> angle >> unit) { // 讀入每組高度、角度和單位
        if(unit == "min") { // 角度單位是角分
            angle = angle/60; // 60 角分等於 1 度
        } // 轉換後統一以度表示
        angle = fmod(angle,360); // 去掉完整的 360 度圈數
        if(angle > 180) { // 超過半圈時要取另一邊的較小夾角
            angle = 360-angle; // 把角度改成不大於 180 度
        } // 較小夾角已準備好
        double r = 6440+h; // 衛星軌道半徑等於地球半徑加高度
        double rad = angle*pi/180; // 把度轉成公式需要的弧度
        double arc = r*rad; // 弧長公式：半徑乘弧度
        double chord = 2*r*sin(rad/2); // 弦長公式：2r 乘上半角的正弦
        cout << arc << " " << chord << "\n"; // 依序印弧長和弦長
    } // 繼續下一筆
`);

solutions[10222] = program(R`
    string key = char(96) + string("1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./"); // char(96) 是鍵盤左上的反引號
    char c; // c 保存原始字元
    while(cin.get(c)) { // 逐字讀入，保留空白與換行
        char lower = tolower((unsigned char)c); // 字母統一轉小寫比對
        int position = -1; // -1 代表還沒在鍵盤字串裡找到
        for(int i = 0; i < (int)key.size(); i++) { // 逐一尋找這個按鍵
            if(key[i] == lower) { // 找到對應按鍵
                position = i; // 保存按鍵在鍵盤字串中的位置
                break; // 已找到，不用再查
            } // 不是這個按鍵就繼續
        } // 按鍵查找完成
        if(position >= 2) { // 左邊至少還有兩個按鍵
            cout << key[position-2]; // 印左邊第二個按鍵
        } else { // 空格、換行或無法對應的字元
            cout << c; // 按原樣保留
        } // 完成一個字元的解碼
    } // 一直處理到 EOF
`);

solutions[10226] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    string s; // s 暫存讀到的文字行
    getline(cin,s); // 吃掉組數後面的換行
    getline(cin,s); // 吃掉題目在第一組前的空白行
    for(int k = 0; k < t; k++) { // 每次統計一組樹木
        int n = 0; // n 是本組讀入的樹木總數
        while(getline(cin,s) && s != "") { // 一個樹名佔一行，遇到空行或 EOF 結束
            tree[n] = s; // 把完整樹名放進一般字串陣列
            n++; // 樹木總數增加
        } // 這組樹名讀完
        sort(tree,tree+n); // 按樹名的字典順序排序
        if(k > 0) { // 第二組之後前面要空一行
            cout << "\n"; // 分隔不同案例
        } // 第一組前不空行
        int i = 0; // i 指向目前還沒統計的第一棵樹
        while(i < n) { // 依序把相同樹名分成一組
            int j = i; // j 往後找相同樹名的結尾
            while(j < n && tree[j] == tree[i]) { // 仍是同一種樹
                j++; // 繼續往後看
            } // i 到 j-1 都是相同樹名
            double percent = 100.0*(j-i)/n; // 這個樹種的棵數除以總棵數再乘 100
            cout << tree[i] << " " << fixed << setprecision(4) << percent << "\n"; // 印樹名和百分比
            i = j; // 直接移到下一個不同樹種
        } // 所有樹種輸出完成
    } // 繼續下一組
`, R`string tree[1000005]; // 一般字串陣列，容量依原題最多一百萬棵樹設定`);

solutions[10235] = program(R`
    int n; // n 是要判斷的整數
    while(cin >> n) { // 一直讀到 EOF
        int x = n, reversed = 0; // x 用來拆數字，reversed 保存反轉結果
        while(x > 0) { // 逐一拿出原數的最後一位
            reversed = reversed*10 + x%10; // 把取出的位數接到反轉結果後面
            x = x/10; // 去掉原數已使用的最後一位
        } // 反轉完成
        if(!prime(n)) { // 原數不是質數
            cout << n << " is not prime.\n"; // 直接輸出不是質數
        } else if(reversed != n && prime(reversed)) { // 反轉後不同，且反轉數也是質數
            cout << n << " is emirp.\n"; // 這種質數稱為 emirp
        } else { // 原數是質數，但不符合 emirp 條件
            cout << n << " is prime.\n"; // 只輸出一般質數
        } // 完成本筆判斷
    } // 繼續下一筆
`, R`
bool prime(int n) { // 判斷 n 是否為質數
    if(n < 2) { // 0 和 1 都不是質數
        return false; // 直接回傳不是質數
    } // n 至少為 2 才需要試除
    for(int d = 2; d*d <= n; d++) { // 因數只需試到平方根
        if(n % d == 0) { // 找到 1 和自己以外的因數
            return false; // n 不是質數
        } // 不能整除就繼續下一個 d
    } // 全部候選因數都試完
    return true; // 沒找到因數，因此是質數
} // 質數判斷函式結束
`);

solutions[10242] = program(R`
    double x[4], y[4]; // 四個點各自的 x、y 座標
    cout << fixed << setprecision(3); // 座標固定印三位小數
    while(cin >> x[0] >> y[0] >> x[1] >> y[1] >> x[2] >> y[2] >> x[3] >> y[3]) { // 一次讀四個點
        int first = 0, second = 0; // 保存兩個重複點的位置
        for(int i = 0; i < 4; i++) { // 選第一個點
            for(int j = i+1; j < 4; j++) { // 只比較它後面的點
                if(x[i] == x[j] && y[i] == y[j]) { // 兩個座標都相同就是重複點
                    first = i; // 保存第一個重複點索引
                    second = j; // 保存第二個重複點索引
                } // 完成這一對檢查
            } // 這個點和後面的點比較完畢
        } // 已找出重複點
        double answerX = -x[first], answerY = -y[first]; // 公式先減掉重複點一次
        for(int i = 0; i < 4; i++) { // 找另外兩個不重複的點
            if(i != first && i != second) { // 只加上那兩個相鄰點
                answerX = answerX+x[i]; // 累加 x 座標
                answerY = answerY+y[i]; // 累加 y 座標
            } // 重複點的兩個位置都跳過
        } // 得到兩相鄰點相加減重複點的結果
        cout << answerX << " " << answerY << "\n"; // 印缺少頂點的座標
    } // 繼續下一筆
`);

solutions[10252] = program(R`
    string a, b; // a、b 保存兩行文字
    while(getline(cin,a) && getline(cin,b)) { // 每兩行是一組，直到 EOF
        int x[26] = {}, y[26] = {}; // 分別統計兩行中 a 到 z 的次數
        for(int i = 0; i < (int)a.size(); i++) { // 統計第一行
            x[a[i]-'a']++; // 字母減 'a' 可取得 0 到 25 的索引
        } // 第一行計數完成
        for(int i = 0; i < (int)b.size(); i++) { // 統計第二行
            y[b[i]-'a']++; // 對應字母的計數加 1
        } // 第二行計數完成
        for(int i = 0; i < 26; i++) { // 由 a 到 z 依序輸出
            int count = min(x[i],y[i]); // 共同字元只能保留兩邊較少的次數
            for(int j = 0; j < count; j++) { // 這個字母要重複印 count 次
                cout << char('a'+i); // 把索引換回字母
            } // 這種字母輸出完畢
        } // 共同字元全部輸出完畢
        cout << "\n"; // 每組結果換一行
    } // 繼續讀下一對文字
`);

solutions[10268] = program(R`
    long long x; // x 是要求導數值的位置
    string s; // s 保存一整行係數
    while(cin >> x) { // 每組先讀 x，直到 EOF
        getline(cin,s); // 吃掉 x 後面的換行
        getline(cin,s); // 讀取由高次到常數項的整行係數
        stringstream input(s); // 把這一行當成小型輸入，才能知道它何時結束
        long long value = 0, derivative = 0, coefficient; // 保存原多項式與導數的目前值
        while(input >> coefficient) { // 依序讀每個係數，不需要動態容器
            derivative = derivative*x + value; // 新導數值等於舊導數乘 x 加舊多項式值
            value = value*x + coefficient; // Horner 法更新原多項式值
        } // 所有係數算完，derivative 就是答案
        cout << derivative << "\n"; // 印在 x 處的導數值
    } // 繼續下一組
`);

solutions[10409] = program(R`
    int n; // n 是滾動指令數
    while(cin >> n && n != 0) { // 指令數 0 表示結束
        int top = 1, bottom = 6, north = 2, south = 5, east = 4, west = 3; // 初始六面點數
        for(int i = 0; i < n; i++) { // 依序執行 n 次滾動
            string direction; // 保存這次滾動方向
            cin >> direction; // 讀取 north、south、east 或 west
            int oldTop = top; // 先暫存舊頂面，避免更新後找不到舊值
            if(direction == "north") { // 向北滾，南面會上來
                top = south; // 舊南面變成新頂面
                south = bottom; // 舊底面變成新南面
                bottom = north; // 舊北面變成新底面
                north = oldTop; // 舊頂面變成新北面
            } else if(direction == "south") { // 向南滾，北面會上來
                top = north; // 舊北面變成新頂面
                north = bottom; // 舊底面變成新北面
                bottom = south; // 舊南面變成新底面
                south = oldTop; // 舊頂面變成新南面
            } else if(direction == "east") { // 向東滾，西面會上來
                top = west; // 舊西面變成新頂面
                west = bottom; // 舊底面變成新西面
                bottom = east; // 舊東面變成新底面
                east = oldTop; // 舊頂面變成新東面
            } else { // 剩下的 west 表示向西滾
                top = east; // 舊東面變成新頂面
                east = bottom; // 舊底面變成新東面
                bottom = west; // 舊西面變成新底面
                west = oldTop; // 舊頂面變成新西面
            } // 完成一次滾動，另外兩面不動
        } // 所有方向指令執行完畢
        cout << top << "\n"; // 印最後的頂面點數
    } // 繼續下一組
`);

solutions[10415] = program(R`
    string note = "cdefgabCDEFGAB"; // 音符順序，與下方指法表一一對應
    string finger[14] = { // 一般字串陣列，每列十個位置對應手指 1 到 10
        "0111001111", // 小寫 c 的指法，1 代表按住
        "0111001110", // 小寫 d 的指法
        "0111001100", // 小寫 e 的指法
        "0111001000", // 小寫 f 的指法
        "0111000000", // 小寫 g 的指法
        "0110000000", // 小寫 a 的指法
        "0100000000", // 小寫 b 的指法
        "0010000000", // 大寫 C 的指法
        "1111001110", // 大寫 D 的指法
        "1111001100", // 大寫 E 的指法
        "1111001000", // 大寫 F 的指法
        "1111000000", // 大寫 G 的指法
        "1110000000", // 大寫 A 的指法
        "1100000000" // 大寫 B 的指法
    }; // 指法表設定完成
    int t; // t 是曲目數
    cin >> t; // 讀入曲目數
    string song; // song 保存一首曲子
    getline(cin,song); // 吃掉 t 後面的換行
    while(t--) { // 每首曲子要獨立計算
        getline(cin,song); // 讀整行，空行也是合法的空曲子
        int count[10] = {}; // 十根手指的按下次數全部歸零
        string old = "0000000000"; // 演奏前所有手指都是放開狀態
        for(int i = 0; i < (int)song.size(); i++) { // 依序處理每個音符
            int position = 0; // 尋找這個音符在指法表的位置
            while(note[position] != song[i]) { // 尚未找到對應音符
                position++; // 看下一個音符
            } // 已找到指法表索引
            for(int j = 0; j < 10; j++) { // 檢查十根手指
                if(finger[position][j] == '1' && old[j] == '0') { // 從放開變成按下才計算
                    count[j]++; // 這根手指新按下一次
                } // 持續按住或放開都不增加次數
            } // 十根手指檢查完成
            old = finger[position]; // 保存現在指法，作為下一音符的上一個狀態
        } // 整首曲子處理完畢
        for(int i = 0; i < 10; i++) { // 按手指 1 到 10 順序輸出
            if(i > 0) { // 第一個數字前不要印空格
                cout << " "; // 後續數字用一個空格分開
            } // 空格處理完成
            cout << count[i]; // 印這根手指的按下次數
        } // 十個計數輸出完畢
        cout << "\n"; // 每首曲子換一行
    } // 繼續下一首
`);

solutions[10420] = program(R`
    int n; // n 是紀錄行數
    cin >> n; // 讀取行數
    string country[2005], rest; // 一般陣列存國名，rest 用來略過人名
    for(int i = 0; i < n; i++) { // 讀入每一行紀錄
        cin >> country[i]; // 第一個單字就是國名
        getline(cin,rest); // 同一行剩下的人名不需要統計
    } // 國名全部讀完
    sort(country,country+n); // 國名依字典順序排列，相同國名會連在一起
    int i = 0; // 從第一筆未統計的國名開始
    while(i < n) { // 還有國名就繼續
        int j = i; // j 往後找相同國名
        while(j < n && country[j] == country[i]) { // 這筆和目前國家相同
            j++; // 繼續向後找
        } // 相同國名位於 i 到 j-1，共 j-i 筆
        cout << country[i] << " " << j-i << "\n"; // 印國名和筆數
        i = j; // 移到下一個不同的國家
    } // 全部國家統計完畢
`);

solutions[10642] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    for(int k = 1; k <= t; k++) { // Case 編號由 1 開始
        long long x1, y1, x2, y2; // 保存起點和終點座標
        cin >> x1 >> y1 >> x2 >> y2; // 依序讀入兩點
        long long d1 = x1+y1, d2 = x2+y2; // x+y 是所在對角線編號
        long long first = d1*(d1+1)/2 + x1; // 起點前的完整對角線點數，加上本線位置
        long long second = d2*(d2+1)/2 + x2; // 用同樣方式計算終點編號
        cout << "Case " << k << ": " << second-first << "\n"; // 兩個編號相減就是行走步數
    } // 繼續下一組
`);

solutions[10783] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    for(int k = 1; k <= t; k++) { // Case 編號從 1 開始
        int a, b, sum = 0; // a、b 是區間端點，sum 是奇數和
        cin >> a >> b; // 讀入區間
        for(int i = a; i <= b; i++) { // 包含兩端，逐個檢查
            if(i % 2 != 0) { // 除以 2 餘數不是 0 就是奇數
                sum = sum+i; // 把奇數加進總和
            } // 偶數略過
        } // 整個區間加總完畢
        cout << "Case " << k << ": " << sum << "\n"; // 印案例編號和答案
    } // 繼續下一組
`);

solutions[10812] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    while(t--) { // 每次還原一組分數
        long long s, d; // s 是總分，d 是分差
        cin >> s >> d; // 讀入總分和分差
        if(s < d || (s+d) % 2 != 0) { // 分差太大或還原後不是整數，都無解
            cout << "impossible\n"; // 印指定無解訊息
        } else { // 分數可還原成兩個非負整數
            long long high = (s+d)/2; // 較高分等於總分加分差，再除以 2
            long long low = (s-d)/2; // 較低分等於總分減分差，再除以 2
            cout << high << " " << low << "\n"; // 高分在前，低分在後
        } // 完成這組分數判斷
    } // 繼續下一組
`);

solutions[10908] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    while(t--) { // 一次處理一張地圖
        int m, n, q; // m 是列數，n 是欄數，q 是查詢數
        cin >> m >> n >> q; // 讀取地圖大小和查詢數
        char a[105][105]; // 一般二維字元陣列，保存地圖
        for(int i = 0; i < m; i++) { // 逐列讀入地圖
            cin >> a[i]; // 一列字元存入 a[i]
        } // 地圖讀取完成
        cout << m << " " << n << " " << q << "\n"; // 原題要求先輸出這三個數
        while(q--) { // 每次處理一個中心格
            int r, c; // r、c 是由 0 開始的中心座標
            cin >> r >> c; // 讀取查詢中心
            int answer = 1; // 中心一格一定可形成邊長 1
            for(int radius = 1; ; radius++) { // 半徑每增加 1，邊長增加 2
                if(r-radius < 0 || r+radius >= m || c-radius < 0 || c+radius >= n) { // 方形超出地圖
                    break; // 不可能再擴大
                } // 方形在地圖內才檢查字元
                bool ok = true; // 先假設新增的外圈全都相同
                for(int i = r-radius; i <= r+radius; i++) { // 檢查左右兩條外邊
                    if(a[i][c-radius] != a[r][c] || a[i][c+radius] != a[r][c]) { // 邊上有不同字元
                        ok = false; // 這個方形不符合
                    } // 完成這一列左右邊的檢查
                } // 左右兩邊檢查完畢
                for(int j = c-radius; j <= c+radius; j++) { // 檢查上下兩條外邊
                    if(a[r-radius][j] != a[r][c] || a[r+radius][j] != a[r][c]) { // 邊上有不同字元
                        ok = false; // 這個方形不符合
                    } // 完成這一欄上下邊的檢查
                } // 上下兩邊檢查完畢，內部已在前一輪確認
                if(!ok) { // 外圈只要有不同字元就停止
                    break; // 最大答案維持上一輪
                } // 整圈相同才更新答案
                answer = radius*2+1; // 半徑 radius 的正方形邊長
            } // 這個中心已找到最大邊長
            cout << answer << "\n"; // 每個查詢印一行答案
        } // 本張地圖的查詢處理完畢
    } // 繼續下一張
`);

solutions[10922] = program(R`
    string s; // 原數可能很長，所以用字串保存
    while(cin >> s && s != "0") { // 字串 0 表示結束
        int sum = 0; // sum 保存原數各位數字的和
        for(int i = 0; i < (int)s.size(); i++) { // 逐一讀取每位數字
            sum = sum + s[i]-'0'; // 字元減 '0' 轉成數字後累加
        } // 原數的數字和計算完成
        if(sum % 9 != 0) { // 數字和不是 9 的倍數，原數也不是
            cout << s << " is not a multiple of 9.\n"; // 印指定失敗句型
        } else { // 原數是 9 的倍數，需要計算 degree
            int degree = 1; // 剛才對原數取數字和已經算一次
            while(sum > 9) { // 還沒變成 9 就繼續加總各位
                int next = 0; // next 保存下一次數字和
                while(sum > 0) { // 逐位拆開目前總和
                    next = next + sum%10; // 加上目前個位數
                    sum = sum/10; // 去掉目前個位數
                } // 這一次加總完成
                sum = next; // 更新為新的數字和
                degree++; // 做數字和的次數加 1
            } // sum 已經是 9
            cout << s << " is a multiple of 9 and has 9-degree " << degree << ".\n"; // 印原數和 degree
        } // 完成本筆判斷
    } // 繼續下一筆
`);

solutions[10929] = program(R`
    string s; // 用字串保存可能很長的整數
    while(cin >> s && s != "0") { // 讀到單獨的 0 就結束
        int sum = 0; // sum 保存奇偶位置交錯加減的結果
        for(int i = 0; i < (int)s.size(); i++) { // 從左到右檢查每一位
            if(i % 2 == 0) { // 索引 0、2、4 等位置
                sum = sum + s[i]-'0'; // 這些位數加進總和
            } else { // 索引 1、3、5 等位置
                sum = sum - (s[i]-'0'); // 這些位數從總和扣掉
            } // 完成目前這一位
        } // 交錯和計算完成
        if(sum % 11 == 0) { // 交錯和可被 11 整除，原數也可以
            cout << s << " is a multiple of 11.\n"; // 印是 11 倍數的句型
        } else { // 交錯和不能被 11 整除
            cout << s << " is not a multiple of 11.\n"; // 印不是 11 倍數的句型
        } // 完成本筆輸出
    } // 繼續下一筆
`);

solutions[10931] = program(R`
    int n; // n 是正整數
    while(cin >> n && n != 0) { // 0 是結束標記
        int bit[35], length = 0, count = 0; // bit 保存二進位，length 是位數，count 是 1 的數量
        while(n > 0) { // 反覆除以 2 取得每一位元
            bit[length] = n % 2; // 餘數是目前最低位，先放在陣列前面
            count = count + bit[length]; // 位元是 1 就增加計數
            length++; // 已保存的位數加 1
            n = n/2; // 去掉已處理的最低位元
        } // bit 內的順序是低位到高位
        cout << "The parity of "; // 印指定前綴
        for(int i = length-1; i >= 0; i--) { // 反向讀陣列，改成高位到低位
            cout << bit[i]; // 印出一個二進位數字
        } // 二進位字串輸出完成
        cout << " is " << count << " (mod 2).\n"; // 印 1 的數量和固定後綴
    } // 繼續下一筆
`);

solutions[11005] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    for(int k = 1; k <= t; k++) { // 案例編號從 1 開始
        int cost[36]; // 一般陣列保存數字 0 到 35 的成本
        for(int i = 0; i < 36; i++) { // 依序讀入 36 種數字成本
            cin >> cost[i]; // 保存數字 i 的印製成本
        } // 成本表讀取完畢
        if(k > 1) { // 第二組之後前面要空一行
            cout << "\n"; // 分隔案例
        } // 第一組前不空行
        cout << "Case " << k << ":\n"; // 印案例標題
        int q; // q 是查詢數
        cin >> q; // 讀入查詢數
        while(q--) { // 每次計算一個整數的最低成本底數
            int n; // n 是要轉換的十進位數字
            cin >> n; // 讀入查詢數字
            int total[37] = {}, best = INT_MAX; // total[b] 記錄 b 進位總成本
            for(int base = 2; base <= 36; base++) { // 測試所有合法底數
                int x = n; // 複製 n，避免破壞之後要印的原數
                do { // 即使 n 是 0，也必須計算數字 0 一次
                    total[base] = total[base] + cost[x%base]; // 餘數是這一位的數字，累加成本
                    x = x/base; // 去掉已處理的一位
                } while(x > 0); // 還有高位數字就繼續
                best = min(best,total[base]); // 更新所有底數中的最低成本
            } // 2 到 36 進位的成本都已計算
            cout << "Cheapest base(s) for number " << n << ":"; // 印查詢前綴
            for(int base = 2; base <= 36; base++) { // 底數由小到大輸出
                if(total[base] == best) { // 並列最低成本的底數全部都要印
                    cout << " " << base; // 每個底數前加一個空格
                } // 成本較高的底數跳過
            } // 最低成本底數輸出完畢
            cout << "\n"; // 每筆查詢換行
        } // 本組查詢處理完畢
    } // 繼續下一組
`);

solutions[11063] = program(R`
    int n, number = 0; // n 是數列長度，number 是案例編號
    while(cin >> n) { // 每組先讀 n，直到 EOF
        int a[105]; // 一般陣列保存最多 100 個數
        bool seen[20005] = {}; // 原題每個數不超過 10000，兩數和最多 20000
        bool ok = true; // 先假設符合 B2 條件
        for(int i = 0; i < n; i++) { // 依序讀入數列
            cin >> a[i]; // 保存第 i 個值
            if(a[i] <= 0) { // B2 數列必須全是正數
                ok = false; // 有零或負數就不符合
            } // 繼續讀完全部數字
            if(i > 0 && a[i] <= a[i-1]) { // 必須嚴格遞增，不能相等
                ok = false; // 順序不符合也判定失敗
            } // 完成這個元素的檢查
        } // 數列讀取完成
        for(int i = 0; i < n; i++) { // 選第一個加數
            for(int j = i; j < n; j++) { // j 從 i 開始，允許同一元素加自己
                int sum = a[i]+a[j]; // 算這一對數的和
                if(sum < 0 || sum > 20000) { // 防止不合法數值當成陣列索引
                    ok = false; // 超出題目範圍就判定不符合
                } else if(seen[sum]) { // 這個和已被另一對數使用
                    ok = false; // 兩兩和重複就不符合 B2
                } else { // 這個和是第一次出現
                    seen[sum] = true; // 用一般布林陣列記錄它
                } // 完成這一對的檢查
            } // 目前 i 對應的所有 j 都檢查完畢
        } // 全部數對檢查完成
        number++; // 案例編號加 1
        cout << "Case #" << number << ": It is "; // 印固定前綴
        if(ok) { // 全部條件都通過
            cout << "a B2-Sequence.\n\n"; // 每組結果後需要一個空行
        } else { // 至少有一項條件不符合
            cout << "not a B2-Sequence.\n\n"; // 失敗句型也要留空行
        } // 完成本組輸出
    } // 繼續下一組
`);

solutions[11150] = program(R`
    int n; // n 是一開始買的汽水瓶數
    while(cin >> n) { // 多筆資料一直讀到 EOF
        int sum = n, empty = n; // 先喝完買來的 n 瓶，得到 n 個空瓶
        while(empty >= 3) { // 至少三個空瓶才可以兌換
            int fresh = empty/3; // 本輪能換到的新汽水數
            sum = sum + fresh; // 換到的汽水也都喝掉，加入總瓶數
            empty = empty%3 + fresh; // 剩餘空瓶加上新汽水喝出的空瓶
        } // 空瓶已不足三個
        if(empty == 2) { // 剩兩個時可以借一個空瓶再換一次
            sum++; // 喝完後得到的空瓶剛好歸還，所以能多喝一瓶
        } // 剩零或一個就無法再換
        cout << sum << "\n"; // 印最多喝到的瓶數
    } // 繼續下一筆
`);

solutions[11321] = program(R`
    int n; // n 是這組數字個數，m 是全域的除數
    while(cin >> n >> m) { // 每組先讀 n 和 m
        cout << n << " " << m << "\n"; // 每組都要印 n m，包含最後的 0 0
        if(n == 0 && m == 0) { // 0 0 代表輸入結束
            break; // 不再讀取數列
        } // 其他情況讀入 n 個數
        int a[10005]; // 一般陣列保存數列
        for(int i = 0; i < n; i++) { // 逐一讀取整數
            cin >> a[i]; // 存在 a[i]
        } // 讀入完成
        sort(a,a+n,compare); // 用一般比較函式排序，沒有 lambda 或動態容器
        for(int i = 0; i < n; i++) { // 由前到後印排序結果
            cout << a[i] << "\n"; // 每個數各佔一行
        } // 本組輸出完成
    } // 繼續下一組
`, R`
int m; // compare 函式和 main 都需要使用同一個除數 m
bool compare(int a, int b) { // 回傳 true 表示 a 應該排在 b 前面
    if(a % m != b % m) { // 第一層規則：比較除以 m 的餘數
        return a % m < b % m; // 餘數較小的排前面，負數沿用 C++ 餘數規則
    } // 餘數相同才繼續比較奇偶
    bool oddA = a % 2 != 0, oddB = b % 2 != 0; // 餘數非零就是奇數，負奇數也適用
    if(oddA != oddB) { // 一奇一偶時
        return oddA; // a 是奇數才應排前面
    } // 接下來兩數一定同為奇數或同為偶數
    if(oddA) { // 兩個都是奇數
        return a > b; // 奇數數值大的排前面
    } // 其他情況都是偶數
    return a < b; // 偶數數值小的排前面
} // 比較函式結束
`);

solutions[11332] = program(R`
    string s; // 用字串讀入數字
    while(cin >> s && s != "0") { // 單獨的 0 表示結束
        while(s.size() > 1) { // 只要還有兩位以上就繼續取數字和
            int sum = 0; // 每次重新從 0 加起
            for(int i = 0; i < (int)s.size(); i++) { // 逐一處理每位數字
                sum = sum + s[i]-'0'; // 字元轉成整數後加進總和
            } // 這一次數字和計算完成
            s = to_string(sum); // 把新總和轉回字串，準備檢查是否仍超過一位
        } // s 已經只剩一個數字
        cout << s << "\n"; // 印最後的一位數結果
    } // 繼續下一筆
`);

solutions[11349] = program(R`
    int t; // t 是測試組數
    cin >> t; // 讀入組數
    for(int k = 1; k <= t; k++) { // Test 編號從 1 開始
        char letter, equal; // 用來讀取題目中的 N 和等號
        int n; // n 是矩陣的邊長
        cin >> letter >> equal >> n; // 讀取像 N = 3 這樣的輸入
        long long a[105][105]; // 一般二維陣列，矩陣元素需要較大整數
        bool ok = true; // 先假設矩陣非負且中心對稱
        for(int i = 0; i < n; i++) { // 逐列讀入矩陣
            for(int j = 0; j < n; j++) { // 逐欄讀入元素
                cin >> a[i][j]; // 把元素放入陣列
                if(a[i][j] < 0) { // 題目規定所有元素都必須非負
                    ok = false; // 有任何負數就不是合法對稱矩陣
                } // 完成這個元素的非負檢查
            } // 本列讀取完成
        } // 矩陣全部讀完
        for(int i = 0; i < n; i++) { // 檢查每一列
            for(int j = 0; j < n; j++) { // 檢查每一欄
                if(a[i][j] != a[n-1-i][n-1-j]) { // 與中心對面的元素必須相同
                    ok = false; // 不同就不對稱
                } // 完成這一對元素的比較
            } // 本列的對稱檢查完成
        } // 矩陣檢查完成
        cout << "Test #" << k << ": "; // 印案例前綴
        if(ok) { // 非負和中心對稱都符合
            cout << "Symmetric.\n"; // 印對稱結果
        } else { // 至少一項條件不符合
            cout << "Non-symmetric.\n"; // 印非對稱結果
        } // 完成本組輸出
    } // 繼續下一組
`);

solutions[11417] = program(R`
    int n; // n 是要計算的上限
    while(cin >> n && n != 0) { // 輸入 0 結束
        long long sum = 0; // sum 累加所有數對的最大公因數
        for(int i = 1; i < n; i++) { // 第一個數從 1 到 n-1
            for(int j = i+1; j <= n; j++) { // 第二個數比第一個大，避免重複數對
                int a = i, b = j; // 複製數對，避免改掉迴圈變數
                while(b != 0) { // Euclid 演算法計算最大公因數
                    int r = a % b; // 先保存餘數
                    a = b; // 除數變成下一輪被除數
                    b = r; // 餘數變成下一輪除數
                } // a 就是 gcd(i,j)
                sum = sum + a; // 把這對數的 gcd 加入答案
            } // 目前 i 對應的數對計算完畢
        } // 全部 i<j 的數對都已加總
        cout << sum << "\n"; // 印 G(n)
    } // 繼續下一筆
`);

solutions[11461] = program(R`
    int a, b; // a、b 是閉區間的兩端
    while(cin >> a >> b) { // 一直讀到結束標記
        if(a == 0 && b == 0) { // 0 0 表示結束
            break; // 不輸出這組
        } // 其他區間都要計數
        int count = 0; // count 是區間內的完全平方數個數
        for(int i = 0; i*i <= b; i++) { // 枚舉平方根，平方不超過上界 b
            if(i*i >= a) { // 平方也至少是下界 a，才落在區間內
                count++; // 找到一個完全平方數
            } // 小於 a 的平方不計算
        } // 所有可能的平方數都檢查完畢
        cout << count << "\n"; // 印個數
    } // 繼續下一筆
`);

solutions[12019] = program(R`
    int days[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31}; // 2011 年不是閏年，各月天數固定
    string week[7] = {"Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"}; // 從 1 月 1 日的星期六開始排
    int t; // t 是查詢組數
    cin >> t; // 讀入組數
    while(t--) { // 每次計算一個日期
        int month, day; // month 是月份，day 是日期
        cin >> month >> day; // 讀取月日
        int sum = day-1; // 本月已經過了 day-1 天
        for(int i = 1; i < month; i++) { // 加上目標月之前所有月份
            sum = sum + days[i]; // 累計各月份完整天數
        } // 得到距離 2011/1/1 的天數
        cout << week[sum%7] << "\n"; // 每 7 天循環一次，印對應英文星期
    } // 繼續下一筆
`);

// Difficulty is a suggested learning progression, not an official exam rating.
const order = [10055,10071,10783,10812,11332,11461,11150,272,10929,10922,10931,10019,10035,100,10038,10050,12019,10222,10252,299,10041,10008,10062,10057,11349,10420,10235,10190,10193,11417,948,490,10189,10409,10415,10242,10642,10221,10056,10268,10093,11063,11005,10226,11321,118,10908,10170,10101];
const uniqueOrder = [...new Set(order)];
const raw = fs.readFileSync(new URL('../dist/catalog.js', import.meta.url), 'utf8');
const catalog = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
const ids = catalog.problems.map(p => p.id);
if(ids.length !== 49 || Object.keys(solutions).length !== 49 || uniqueOrder.length !== 49 || ids.some(id => !solutions[id] || !uniqueOrder.includes(id))) {
  throw new Error('Solution/order data must cover all 49 problems: ' + ids.filter(id => !solutions[id] || !uniqueOrder.includes(id)).join(','));
}
for(const p of catalog.problems) {
  p.code = solutions[p.id];
  delete p.previousCode;
  const rank = uniqueOrder.indexOf(p.id) + 1;
  p.practiceRank = rank;
  p.practiceLevel = rank <= 12 ? '基礎' : rank <= 25 ? '入門' : rank <= 38 ? '進階' : '挑戰';
}
const newIdeas = {
  10008: '使用 26 格一般陣列計數，每次挑出次數最多且字母最小的項目。',
  10062: '用一般陣列保存 ASCII 次數，頻率由小到大、ASCII 碼由大到小輸出。',
  10226: '把完整樹名存入一般字串陣列，排序後計算連續相同名稱的數量。',
  10420: '用一般字串陣列保存國名，排序後統計相同國名連續出現幾次。',
  11063: '用一般整數陣列保存數列，再用布林陣列記錄兩兩和是否出現過。',
  10268: '逐個讀係數，以兩個變數更新多項式值與導數值，不需保存整行係數陣列。',
  11461: '枚舉整數 i，檢查平方 i*i 是否落在區間內。'
};
for(const p of catalog.problems) if(newIdeas[p.id]) p.idea = newIdeas[p.id];
catalog.problems.sort((a,b) => a.practiceRank-b.practiceRank);
fs.writeFileSync(new URL('../dist/catalog.js', import.meta.url), 'window.CPE_CATALOG = ' + JSON.stringify(catalog,null,2) + ';\n');

const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(new URL('../dist/teaching.js', import.meta.url), 'utf8'),context);
const teaching = context.window.CPE_TEACHING;
teaching.problems[100].steps = ['依輸入順序保存 a、b，讓輸出可以保留原始順序。','從 min(a,b) 到 max(a,b) 逐一檢查每個起點 i。','以 long long c 保存目前值，sum 從 1 開始計算序列長度。','用 if/else 分開寫偶數除 2、奇數乘 3 加 1，每做一步就將 sum 加 1。','以 f=max(f,sum) 保留最大長度，再印出 a、b、f。'];
teaching.problems[10056].steps = ['若每次抽中機率 p 是 0，答案直接是 0。','令 q=1-p。每輪玩家的相對勝率依序是 1、q、q 的平方，直到 q 的 n-1 次方。','用 for 累加這 n 個相對勝率，得到 total。','第 i 人的相對勝率是 pow(q,i-1)，除以 total 就是答案；這樣也能處理非常小的 p。'];
teaching.problems[10226].steps = ['使用一般字串陣列保存每棵樹的完整名稱。','用 sort(tree,tree+n) 把相同樹名排在一起。','用 i、j 兩個索引找出一段相同樹名；數量就是 j-i。','用 100.0*(j-i)/n 計算百分比，印四位小數。'];
teaching.problems[10420].steps = ['把每一行第一個單字存入一般字串陣列，略過後面的人名。','用 sort(country,country+n) 排序國名。','以 i、j 索引找到相同國名連續出現的範圍。','輸出國名和 j-i，也就是這個國家的紀錄筆數。'];
teaching.problems[11063].steps = ['讀入一般整數陣列，確認全部是正數且嚴格遞增。','用兩層 for 枚舉所有 i≤j 的數對。','用 seen[sum] 這個布林陣列記錄每個和，重複出現就不符合。','印出案例句型，並在每組結果後空一行。'];
teaching.problems[10268].steps = ['每組先讀 x，再把下一整行係數讀成字串。','使用 stringstream 逐個讀取該行的係數。','保留 value 和 derivative 兩個數，以 derivative=derivative*x+value、value=value*x+coefficient 更新。','所有係數處理完後，derivative 就是導數在 x 的值。'];
teaching.problems[11461].steps = ['以 for 迴圈枚舉 i，直到 i*i 大於區間上界 b。','若 i*i 也不小於 a，這個平方就落在閉區間內。','每找到一個完全平方數就把 count 加一。','輸出 count，繼續讀下一組。'];
teaching.problems[10252].goal = '找出兩行小寫英文字母文字共有的字母。每個字母只輸出兩邊都出現的較少次數；最後由 a 到 z 排列。';
teaching.problems[10409].walkthrough = '向 north 滾一次時，原本南面的 5 會到頂面，因此答案變成 5；向 east 滾一次時，原本西面的 3 會到頂面。連續指令則依序更新六面的數字。';
fs.writeFileSync(new URL('../dist/teaching.js', import.meta.url), 'window.CPE_TEACHING = ' + JSON.stringify(teaching,null,2) + ';\n');
console.log('Updated ' + catalog.problems.length + ' commented beginner programs, in practice order.');
