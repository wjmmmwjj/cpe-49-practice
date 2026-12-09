window.CPE_CATALOG = {
  "version": "20261209-r30",
  "problems": [
    {
      "id": 10055,
      "title": "Hashmat the Brave Warrior",
      "zh": "計算兩個軍隊人數的差距。",
      "input": "多組輸入；每行兩個整數，直到 EOF。",
      "output": "輸出每組人數的絕對差。",
      "idea": "直接相減取絕對值。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    long long a, b; // 人數可能很大，所以使用 long long\n    while(cin >> a >> b) { // 每次讀兩支軍隊人數，直到 EOF\n        if(a >= b) { // a 比較大或相等\n            cout << a-b << \"\\n\"; // 大數減小數，答案不會是負數\n        } else { // b 比較大\n            cout << b-a << \"\\n\"; // 改用 b 減 a\n        } // 完成這一組輸出\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10055.html",
      "sample": {
        "input": "10 12\n10 14\n100 200\n",
        "output": "2\n4\n100\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "10 12\n20 10\n",
      "practiceRank": 1,
      "practiceLevel": "基礎"
    },
    {
      "id": 10071,
      "title": "Back to High School Physics",
      "zh": "在等加速度運動條件下，已知時間 t 時速度為 v，求經過 2t 時間的位移。依題目的條件，答案為 2 × v × t。",
      "input": "每行兩個整數 v、t，直到 EOF。",
      "output": "輸出 2*v*t。",
      "idea": "直接相乘。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    long long v, t; // v 是速度，t 是時間，使用較大整數保存乘積\n    while(cin >> v >> t) { // 每次讀一組速度和時間，直到 EOF\n        cout << 2*v*t << \"\\n\"; // 依題目關係，2t 時間的位移是 2*v*t\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10071.html",
      "sample": {
        "input": "0 0\n5 12\n",
        "output": "0\n120\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "0 0\n2 3\n",
      "practiceRank": 2,
      "practiceLevel": "基礎"
    },
    {
      "id": 10783,
      "title": "Odd Sum",
      "zh": "計算給定閉區間內所有奇數的總和。",
      "input": "先給測試組數；每組兩個整數 a、b。",
      "output": "輸出 Case k: 區間內奇數總和。",
      "idea": "逐一檢查奇數並累加。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    for(int k = 1; k <= t; k++) { // Case 編號從 1 開始\n        int a, b, sum = 0; // a、b 是區間端點，sum 是奇數和\n        cin >> a >> b; // 讀入區間\n        for(int i = a; i <= b; i++) { // 包含兩端，逐個檢查\n            if(i % 2 != 0) { // 除以 2 餘數不是 0 就是奇數\n                sum = sum+i; // 把奇數加進總和\n            } // 偶數略過\n        } // 整個區間加總完畢\n        cout << \"Case \" << k << \": \" << sum << \"\\n\"; // 印案例編號和答案\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/107/10783.html",
      "sample": {
        "input": "2\n1\n5\n3\n5\n",
        "output": "Case 1: 9\nCase 2: 8\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "2\n1 10\n3 5\n",
      "practiceRank": 3,
      "practiceLevel": "基礎"
    },
    {
      "id": 10812,
      "title": "Beat the Spread!",
      "zh": "根據兩隊總分及分差，還原兩隊各自分數。",
      "input": "先給測試組數；每組總分 s 和分差 d。",
      "output": "可行時輸出較高、較低分；否則輸出 impossible。",
      "idea": "分數是 (s+d)/2 與 (s-d)/2，檢查整數且不為負。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    while(t--) { // 每次還原一組分數\n        long long s, d; // s 是總分，d 是分差\n        cin >> s >> d; // 讀入總分和分差\n        if(s < d || (s+d) % 2 != 0) { // 分差太大或還原後不是整數，都無解\n            cout << \"impossible\\n\"; // 印指定無解訊息\n        } else { // 分數可還原成兩個非負整數\n            long long high = (s+d)/2; // 較高分等於總分加分差，再除以 2\n            long long low = (s-d)/2; // 較低分等於總分減分差，再除以 2\n            cout << high << \" \" << low << \"\\n\"; // 高分在前，低分在後\n        } // 完成這組分數判斷\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/108/10812.html",
      "sample": {
        "input": "2\n40 20\n20 40\n",
        "output": "30 10\nimpossible\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\n40 20\n20 20\n10 30\n",
      "practiceRank": 4,
      "practiceLevel": "基礎"
    },
    {
      "id": 11332,
      "title": "Summing Digits",
      "zh": "反覆加總各位數，直到結果只剩一位數。",
      "input": "多筆非負整數，0 結束。",
      "output": "輸出最後的一位數字和。",
      "idea": "重複加總字串中的數字。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string s; // 用字串讀入數字\n    while(cin >> s && s != \"0\") { // 單獨的 0 表示結束\n        while(s.size() > 1) { // 只要還有兩位以上就繼續取數字和\n            int sum = 0; // 每次重新從 0 加起\n            for(int i = 0; i < (int)s.size(); i++) { // 逐一處理每位數字\n                sum = sum + s[i]-'0'; // 字元轉成整數後加進總和\n            } // 這一次數字和計算完成\n            s = to_string(sum); // 把新總和轉回字串，準備檢查是否仍超過一位\n        } // s 已經只剩一個數字\n        cout << s << \"\\n\"; // 印最後的一位數結果\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/113/11332.html",
      "sample": {
        "input": "2\n11\n47\n1234567892\n0\n",
        "output": "2\n2\n2\n2\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "123\n999\n0\n",
      "practiceRank": 5,
      "practiceLevel": "基礎"
    },
    {
      "id": 11461,
      "title": "Square Numbers",
      "zh": "計算閉區間 [a,b] 中的完全平方數個數。",
      "input": "多組 a、b，0 0 結束。",
      "output": "輸出每個區間中的完全平方數個數。",
      "idea": "枚舉整數 i，檢查平方 i*i 是否落在區間內。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int a, b; // a、b 是閉區間的兩端\n    while(cin >> a >> b) { // 一直讀到結束標記\n        if(a == 0 && b == 0) { // 0 0 表示結束\n            break; // 不輸出這組\n        } // 其他區間都要計數\n        int count = 0; // count 是區間內的完全平方數個數\n        for(int i = 0; i*i <= b; i++) { // 枚舉平方根，平方不超過上界 b\n            if(i*i >= a) { // 平方也至少是下界 a，才落在區間內\n                count++; // 找到一個完全平方數\n            } // 小於 a 的平方不計算\n        } // 所有可能的平方數都檢查完畢\n        cout << count << \"\\n\"; // 印個數\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/114/11461.html",
      "sample": {
        "input": "1 4\n1 10\n0 0\n",
        "output": "2\n3\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1 10\n10 20\n0 0\n",
      "practiceRank": 6,
      "practiceLevel": "基礎"
    },
    {
      "id": 11150,
      "title": "Cola",
      "zh": "用空瓶兌換新汽水，計算買 n 瓶後最多能喝幾瓶；最後可借空瓶再歸還。",
      "input": "多筆整數 n，直到 EOF。",
      "output": "每筆輸出最多喝到的瓶數。",
      "idea": "每 3 個空瓶換 1 瓶，剩 2 瓶可借 1 個再換一次。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n; // n 是一開始買的汽水瓶數\n    while(cin >> n) { // 多筆資料一直讀到 EOF\n        int sum = n, empty = n; // 先喝完買來的 n 瓶，得到 n 個空瓶\n        while(empty >= 3) { // 至少三個空瓶才可以兌換\n            int fresh = empty/3; // 本輪能換到的新汽水數\n            sum = sum + fresh; // 換到的汽水也都喝掉，加入總瓶數\n            empty = empty%3 + fresh; // 剩餘空瓶加上新汽水喝出的空瓶\n        } // 空瓶已不足三個\n        if(empty == 2) { // 剩兩個時可以借一個空瓶再換一次\n            sum++; // 喝完後得到的空瓶剛好歸還，所以能多喝一瓶\n        } // 剩零或一個就無法再換\n        cout << sum << \"\\n\"; // 印最多喝到的瓶數\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/111/11150.html",
      "sample": {
        "input": "8\n",
        "output": "12\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\n10\n",
      "practiceRank": 7,
      "practiceLevel": "基礎"
    },
    {
      "id": 272,
      "title": "TeX Quotes",
      "zh": "將文字中交替出現的雙引號，改成 TeX 左引號和右引號。",
      "input": "多行文字直到 EOF。",
      "output": "左引號輸出兩個反引號，右引號輸出兩個單引號。",
      "idea": "用布林值切換引號方向。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    char c; // c 保存目前讀到的一個字元\n    bool left = true; // 第一個雙引號要換成左引號\n    while(cin.get(c)) { // 逐字讀取，空格和換行也會讀進來\n        if(c == '\"') { // 只轉換雙引號\n            if(left) { // 目前應該輸出左引號\n                cout << char(96) << char(96); // ASCII 96 是反引號，印兩個\n            } else { // 目前應該輸出右引號\n                cout << \"''\"; // 右引號使用兩個單引號\n            } // 完成一次引號替換\n            left = !left; // 下一個引號換成相反方向\n        } else { // 不是雙引號的字元\n            cout << c; // 包括空格和換行，全部照原樣印出\n        } // 完成這個字元的處理\n    } // 一直讀到 EOF\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/2/272.html",
      "sample": {
        "input": "He said \"hello\".\n",
        "output": "He said ``hello''.\n",
        "source": "自編練習測資"
      },
      "practiceRank": 8,
      "practiceLevel": "基礎"
    },
    {
      "id": 10929,
      "title": "You can say 11",
      "zh": "判斷一個整數能否被 11 整除。",
      "input": "多筆整數字串，0 結束。",
      "output": "輸出題目指定句型，說明是否為 11 的倍數。",
      "idea": "交錯加減各位數，檢查結果是否能被 11 整除。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string s; // 用字串保存可能很長的整數\n    while(cin >> s && s != \"0\") { // 讀到單獨的 0 就結束\n        int sum = 0; // sum 保存奇偶位置交錯加減的結果\n        for(int i = 0; i < (int)s.size(); i++) { // 從左到右檢查每一位\n            if(i % 2 == 0) { // 索引 0、2、4 等位置\n                sum = sum + s[i]-'0'; // 這些位數加進總和\n            } else { // 索引 1、3、5 等位置\n                sum = sum - (s[i]-'0'); // 這些位數從總和扣掉\n            } // 完成目前這一位\n        } // 交錯和計算完成\n        if(sum % 11 == 0) { // 交錯和可被 11 整除，原數也可以\n            cout << s << \" is a multiple of 11.\\n\"; // 印是 11 倍數的句型\n        } else { // 交錯和不能被 11 整除\n            cout << s << \" is not a multiple of 11.\\n\"; // 印不是 11 倍數的句型\n        } // 完成本筆輸出\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/109/10929.html",
      "sample": {
        "input": "112233\n30800\n2937\n323455693\n5038297\n112234\n0\n",
        "output": "112233 is a multiple of 11.\n30800 is a multiple of 11.\n2937 is a multiple of 11.\n323455693 is a multiple of 11.\n5038297 is a multiple of 11.\n112234 is not a multiple of 11.\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "112233\n30800\n0\n",
      "practiceRank": 9,
      "practiceLevel": "基礎"
    },
    {
      "id": 10922,
      "title": "2 the 9s",
      "zh": "判斷整數是否為 9 的倍數；若是，計算反覆做各位數和直到得到 9 的次數。",
      "input": "多筆整數字串，0 結束。",
      "output": "輸出是否為 9 的倍數及其 9-degree。",
      "idea": "重複計算數字總和直到小於 10。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string s; // 原數可能很長，所以用字串保存\n    while(cin >> s && s != \"0\") { // 字串 0 表示結束\n        int sum = 0; // sum 保存原數各位數字的和\n        for(int i = 0; i < (int)s.size(); i++) { // 逐一讀取每位數字\n            sum = sum + s[i]-'0'; // 字元減 '0' 轉成數字後累加\n        } // 原數的數字和計算完成\n        if(sum % 9 != 0) { // 數字和不是 9 的倍數，原數也不是\n            cout << s << \" is not a multiple of 9.\\n\"; // 印指定失敗句型\n        } else { // 原數是 9 的倍數，需要計算 degree\n            int degree = 1; // 剛才對原數取數字和已經算一次\n            while(sum > 9) { // 還沒變成 9 就繼續加總各位\n                int next = 0; // next 保存下一次數字和\n                while(sum > 0) { // 逐位拆開目前總和\n                    next = next + sum%10; // 加上目前個位數\n                    sum = sum/10; // 去掉目前個位數\n                } // 這一次加總完成\n                sum = next; // 更新為新的數字和\n                degree++; // 做數字和的次數加 1\n            } // sum 已經是 9\n            cout << s << \" is a multiple of 9 and has 9-degree \" << degree << \".\\n\"; // 印原數和 degree\n        } // 完成本筆判斷\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/109/10922.html",
      "sample": {
        "input": "999999999999999999999\n9\n9999999999999999999999999999998\n0\n",
        "output": "999999999999999999999 is a multiple of 9 and has 9-degree 3.\n9 is a multiple of 9 and has 9-degree 1.\n9999999999999999999999999999998 is not a multiple of 9.\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "999\n123\n0\n",
      "practiceRank": 10,
      "practiceLevel": "基礎"
    },
    {
      "id": 10931,
      "title": "Parity",
      "zh": "將正整數轉成二進位，並計算其中 1 的數量。",
      "input": "多筆正整數，0 結束。",
      "output": "輸出二進位字串及 1 的數量。",
      "idea": "反覆除以 2 取得位元，反轉後輸出。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n; // n 是正整數\n    while(cin >> n && n != 0) { // 0 是結束標記\n        int bit[35], length = 0, count = 0; // bit 保存二進位，length 是位數，count 是 1 的數量\n        while(n > 0) { // 反覆除以 2 取得每一位元\n            bit[length] = n % 2; // 餘數是目前最低位，先放在陣列前面\n            count = count + bit[length]; // 位元是 1 就增加計數\n            length++; // 已保存的位數加 1\n            n = n/2; // 去掉已處理的最低位元\n        } // bit 內的順序是低位到高位\n        cout << \"The parity of \"; // 印指定前綴\n        for(int i = length-1; i >= 0; i--) { // 反向讀陣列，改成高位到低位\n            cout << bit[i]; // 印出一個二進位數字\n        } // 二進位字串輸出完成\n        cout << \" is \" << count << \" (mod 2).\\n\"; // 印 1 的數量和固定後綴\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/109/10931.html",
      "sample": {
        "input": "1\n2\n10\n21\n0\n",
        "output": "The parity of 1 is 1 (mod 2).\nThe parity of 10 is 1 (mod 2).\nThe parity of 1010 is 2 (mod 2).\nThe parity of 10101 is 3 (mod 2).\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n7\n0\n",
      "practiceRank": 11,
      "practiceLevel": "基礎"
    },
    {
      "id": 10019,
      "title": "Funny Encryption Method",
      "zh": "將同一串十進位數字分別視為十進位與十六進位，計算兩種數值的二進位表示中有多少個 1。例如 265 的兩個答案為 3、5。",
      "input": "第一行為測試組數 T；接著 T 個十進位整數 M，1 ≤ M ≤ 9999。",
      "output": "每組只輸出 b1 b2，中間一個空白，不加案例編號。",
      "idea": "b1 計算 M 的二進位 1 數；b2 逐一取 M 的十進位數字，再加總每個數字的二進位 1 數。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    while(t--) { // 一次處理一個整數\n        int n; // n 保存題目給的十進位整數\n        cin >> n; // 讀入 n\n        int x = n, b1 = 0, b2 = 0; // b1、b2 是兩種表示法的 1 數量\n        while(x > 0) { // 計算整數本身的二進位 1 數\n            b1 = b1 + x % 2; // 除以 2 的餘數是目前最低位元\n            x = x / 2; // 去掉已經計算的最低位元\n        } // 第一種計算完畢\n        while(n > 0) { // 第二種要逐一處理原數的十進位數字\n            int digit = n % 10; // 取出最後一個十進位數字\n            while(digit > 0) { // 統計這個數字二進位裡的 1\n                b2 = b2 + digit % 2; // 這一位是 1 就加到 b2\n                digit = digit / 2; // 移到這個數字的下一位元\n            } // 這一個十進位數字處理完畢\n            n = n / 10; // 去掉原數的最後一個十進位數字\n        } // 全部十進位數字處理完畢\n        cout << b1 << \" \" << b2 << \"\\n\"; // 只印兩個計數，不加 Case\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10019.html",
      "sample": {
        "input": "3\n265\n111\n1234\n",
        "output": "3 5\n6 3\n5 5\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\n10\n265\n111\n",
      "practiceRank": 12,
      "practiceLevel": "基礎"
    },
    {
      "id": 10035,
      "title": "Primary Arithmetic",
      "zh": "計算兩個整數直式相加時發生幾次進位。",
      "input": "每行兩數，0 0 結束。",
      "output": "輸出 No carry operation.、1 carry operation. 或多次進位的句型。",
      "idea": "從個位數向左逐位相加。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    long long a, b; // 用整數保存兩個加數\n    while(cin >> a >> b) { // 一直讀到 EOF\n        if(a == 0 && b == 0) { // 0 0 是結束標記\n            break; // 這組不需輸出\n        } // 其他數字繼續計算\n        int carry = 0, count = 0; // carry 是上一欄進位，count 是總進位次數\n        while(a > 0 || b > 0) { // 只要任一加數還有數字就繼續\n            int sum = a % 10 + b % 10 + carry; // 個位數加上前一次進位\n            carry = sum / 10; // 總和至少 10 才會得到進位 1\n            count = count + carry; // 有進位就把次數加 1\n            a = a / 10; // 去掉 a 已處理的個位數\n            b = b / 10; // 去掉 b 已處理的個位數\n        } // 全部欄位處理完畢\n        if(count == 0) { // 沒有任何一次進位\n            cout << \"No carry operation.\\n\"; // 印無進位句型\n        } else if(count == 1) { // 恰好只有一次\n            cout << \"1 carry operation.\\n\"; // 一次使用單數 operation\n        } else { // 兩次以上\n            cout << count << \" carry operations.\\n\"; // 多次使用複數 operations\n        } // 完成這一組輸出\n    } // 繼續讀下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10035.html",
      "sample": {
        "input": "123 456\n555 555\n123 594\n0 0\n",
        "output": "No carry operation.\n3 carry operations.\n1 carry operation.\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "123 456\n555 555\n0 0\n",
      "practiceRank": 13,
      "practiceLevel": "入門"
    },
    {
      "id": 100,
      "title": "The 3n + 1 Problem",
      "zh": "在 i 到 j 的範圍內，找出套用奇數乘 3 加 1、偶數除以 2 直到 1 的最長步數。",
      "input": "每行兩個整數 i、j，直到 EOF。",
      "output": "輸出原始 i、j 及範圍內最大 cycle length。",
      "idea": "逐一計算每個數的序列長度並取最大值。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int a, b; // a、b 保存原始輸入，輸出時不能交換順序\n    while(cin >> a >> b) { // 每次讀兩個端點，讀到 EOF 就結束\n        int f = 0; // f 保存目前找到的最大序列長度\n        for(int i = min(a,b); i <= max(a,b); i++) { // 檢查範圍內每個起點\n            long long c = i; // c 是目前數字，long long 可容納乘 3 後的較大數值\n            int sum = 1; // 起點自己也算一個數，所以長度從 1 開始\n            while(c != 1) { // 還沒變成 1 就繼續套規則\n                if(c % 2 == 0) { // 除以 2 的餘數是 0，表示 c 是偶數\n                    c = c / 2; // 偶數除以 2\n                } else { // c 是奇數時執行這裡\n                    c = 3 * c + 1; // 奇數乘以 3 再加 1\n                } // 完成這一次數字轉換\n                sum++; // 每產生一個新數字，序列長度加 1\n            } // c 已經是 1，這個起點的序列計算完畢\n            f = max(f,sum); // 在舊最大值和這次長度之間取較大值\n        } // 全部起點都檢查完畢\n        cout << a << \" \" << b << \" \" << f << \"\\n\"; // 印原始端點和最大長度\n    } // 繼續讀下一組端點\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/1/100.html",
      "sample": {
        "input": "1 10\n100 200\n201 210\n900 1000\n",
        "output": "1 10 20\n100 200 125\n201 210 89\n900 1000 174\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1 10\n100 200\n",
      "practiceRank": 14,
      "practiceLevel": "入門"
    },
    {
      "id": 10038,
      "title": "Jolly Jumpers",
      "zh": "檢查相鄰差的絕對值是否恰好涵蓋 1 到 n-1。",
      "input": "多筆輸入；每筆給 n 及 n 個整數，直到 EOF。",
      "output": "輸出 Jolly 或 Not jolly。",
      "idea": "記錄差值，檢查範圍及是否重複。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n; // n 是一組數列的長度\n    while(cin >> n) { // 每筆先讀 n，直到 EOF\n        int a[3005]; // 一般陣列，保存最多 3000 個數\n        bool seen[3005] = {}; // seen[d] 表示差值 d 是否出現過\n        for(int i = 0; i < n; i++) { // 讀入所有數字\n            cin >> a[i]; // 第 i 個數放在 a[i]\n        } // 讀取完成\n        bool ok = true; // 先假設數列符合 Jolly\n        for(int i = 1; i < n; i++) { // 檢查每一對相鄰數\n            long long d = abs((long long)a[i]-a[i-1]); // 用較大整數算差的絕對值\n            if(d < 1 || d >= n) { // 差值必須落在 1 到 n-1\n                ok = false; // 超出範圍就不符合\n            } else if(seen[d]) { // 合法範圍內但已經出現過\n                ok = false; // 重複差值也不符合\n            } else { // 第一次出現的合法差值\n                seen[d] = true; // 記錄這個差值\n            } // 完成這一對檢查\n        } // 全部相鄰差檢查完畢\n        if(ok) { // n-1 個差值都合法且不重複\n            cout << \"Jolly\\n\"; // 印符合結果\n        } else { // 至少一個差值不符合\n            cout << \"Not jolly\\n\"; // 注意小寫 j，沒有句點\n        } // 完成結果輸出\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10038.html",
      "sample": {
        "input": "4 1 4 2 3\n5 1 4 2 -1 6\n",
        "output": "Jolly\nNot jolly\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 15,
      "practiceLevel": "入門"
    },
    {
      "id": 10050,
      "title": "Hartals",
      "zh": "根據政黨罷工週期計算停擺工作日，週五和週六不計。",
      "input": "先給測試組數；每組給天數、政黨數及各黨週期。",
      "output": "輸出每組損失的工作日數。",
      "idea": "標記罷工日，再排除每週休息日。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    while(t--) { // 每次處理一次罷工情況\n        int n, p; // n 是天數，p 是政黨數\n        cin >> n >> p; // 讀入天數和政黨數\n        bool strike[3655] = {}; // strike[d] 記錄第 d 天是否有政黨罷工\n        for(int i = 0; i < p; i++) { // 逐一處理各政黨\n            int h; // h 是這個政黨的罷工週期\n            cin >> h; // 讀入週期\n            for(int d = h; d <= n; d = d+h) { // 第 h、2h、3h 天都罷工\n                strike[d] = true; // 同一天被標記多次仍只是一個 true\n            } // 這個政黨標記完成\n        } // 全部政黨標記完畢\n        int sum = 0; // sum 保存損失工作日數\n        for(int d = 1; d <= n; d++) { // 檢查第 1 天到第 n 天\n            if(strike[d] && d % 7 != 6 && d % 7 != 0) { // 排除星期五與星期六\n                sum++; // 合法工作日受到罷工影響，計一次\n            } // 完成這一天的檢查\n        } // 所有日期計算完畢\n        cout << sum << \"\\n\"; // 印工作日損失數\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10050.html",
      "sample": {
        "input": "2\n14\n3\n3\n4\n8\n100\n4\n12\n15\n25\n40\n",
        "output": "5\n15\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n14\n3\n3\n4\n8\n",
      "practiceRank": 16,
      "practiceLevel": "入門"
    },
    {
      "id": 12019,
      "title": "Doom's Day Algorithm",
      "zh": "根據 2011 年的月日，找出星期幾。",
      "input": "先給測試組數；每組月份與日期。",
      "output": "每組只輸出英文星期名稱（Monday 到 Sunday），不加 Case 編號。",
      "idea": "由 2011/1/1 是 Saturday 起算天數。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int days[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31}; // 2011 年不是閏年，各月天數固定\n    string week[7] = {\"Saturday\",\"Sunday\",\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\"}; // 從 1 月 1 日的星期六開始排\n    int t; // t 是查詢組數\n    cin >> t; // 讀入組數\n    while(t--) { // 每次計算一個日期\n        int month, day; // month 是月份，day 是日期\n        cin >> month >> day; // 讀取月日\n        int sum = day-1; // 本月已經過了 day-1 天\n        for(int i = 1; i < month; i++) { // 加上目標月之前所有月份\n            sum = sum + days[i]; // 累計各月份完整天數\n        } // 得到距離 2011/1/1 的天數\n        cout << week[sum%7] << \"\\n\"; // 每 7 天循環一次，印對應英文星期\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/120/12019.html",
      "sample": {
        "input": "8\n1 6\n2 28\n4 5\n5 26\n8 1\n11 1\n12 25\n12 31\n",
        "output": "Thursday\nMonday\nTuesday\nThursday\nMonday\nTuesday\nSunday\nSaturday\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\n1 1\n2 14\n12 25\n",
      "practiceRank": 17,
      "practiceLevel": "入門"
    },
    {
      "id": 10222,
      "title": "Decode the Mad man",
      "zh": "依 QWERTY 鍵盤配置，將每個字元解碼為其左邊第二個按鍵。",
      "input": "多行文字直到 EOF。",
      "output": "輸出解碼後文字，空白照原樣保留。",
      "idea": "鍵盤字串使用小寫；先將輸入字母轉小寫，再找左邊第二鍵，空白與換行保持不變。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string key = char(96) + string(\"1234567890-=qwertyuiop[]\\\\asdfghjkl;'zxcvbnm,./\"); // char(96) 是鍵盤左上的反引號\n    char c; // c 保存原始字元\n    while(cin.get(c)) { // 逐字讀入，保留空白與換行\n        char lower = tolower((unsigned char)c); // 字母統一轉小寫比對\n        int position = -1; // -1 代表還沒在鍵盤字串裡找到\n        for(int i = 0; i < (int)key.size(); i++) { // 逐一尋找這個按鍵\n            if(key[i] == lower) { // 找到對應按鍵\n                position = i; // 保存按鍵在鍵盤字串中的位置\n                break; // 已找到，不用再查\n            } // 不是這個按鍵就繼續\n        } // 按鍵查找完成\n        if(position >= 2) { // 左邊至少還有兩個按鍵\n            cout << key[position-2]; // 印左邊第二個按鍵\n        } else { // 空格、換行或無法對應的字元\n            cout << c; // 按原樣保留\n        } // 完成一個字元的解碼\n    } // 一直處理到 EOF\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/102/10222.html",
      "sample": {
        "input": "k[r dyt I[o\n",
        "output": "how are you\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "F ePDI/\n",
      "practiceRank": 18,
      "practiceLevel": "入門"
    },
    {
      "id": 10252,
      "title": "Common Permutation",
      "zh": "找出兩行字串共有的字元，重複字元依共同數量保留。",
      "input": "多組輸入；每組兩行文字直到 EOF。",
      "output": "依字元順序輸出共同字元。",
      "idea": "各自計數，從小到大輸出兩者的較小次數。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string a, b; // a、b 保存兩行文字\n    while(getline(cin,a) && getline(cin,b)) { // 每兩行是一組，直到 EOF\n        int x[26] = {}, y[26] = {}; // 分別統計兩行中 a 到 z 的次數\n        for(int i = 0; i < (int)a.size(); i++) { // 統計第一行\n            x[a[i]-'a']++; // 字母減 'a' 可取得 0 到 25 的索引\n        } // 第一行計數完成\n        for(int i = 0; i < (int)b.size(); i++) { // 統計第二行\n            y[b[i]-'a']++; // 對應字母的計數加 1\n        } // 第二行計數完成\n        for(int i = 0; i < 26; i++) { // 由 a 到 z 依序輸出\n            int count = min(x[i],y[i]); // 共同字元只能保留兩邊較少的次數\n            for(int j = 0; j < count; j++) { // 這個字母要重複印 count 次\n                cout << char('a'+i); // 把索引換回字母\n            } // 這種字母輸出完畢\n        } // 共同字元全部輸出完畢\n        cout << \"\\n\"; // 每組結果換一行\n    } // 繼續讀下一對文字\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/102/10252.html",
      "sample": {
        "input": "pretty\nwomen\nwalking\ndown\nthe\nstreet\n",
        "output": "e\nnw\net\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "pretty\nwomen\nwalking\nin\n",
      "practiceRank": 19,
      "practiceLevel": "入門"
    },
    {
      "id": 299,
      "title": "Train Swapping",
      "zh": "求列車車廂排成遞增順序所需的相鄰交換次數。",
      "input": "先給測試組數；每組給 n 與 n 個車廂編號。",
      "output": "輸出 Optimal train swapping takes X swaps.。",
      "idea": "泡沫排序時累計每次相鄰交換。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    while(t--) { // 每次處理一組列車\n        int n, a[55], sum = 0; // a 保存車廂順序，sum 記交換次數\n        cin >> n; // 讀入車廂數\n        for(int i = 0; i < n; i++) { // 逐一讀入 n 節車廂\n            cin >> a[i]; // 第 i 節車廂編號放進陣列\n        } // 車廂讀取完畢\n        for(int i = 0; i < n; i++) { // 泡沫排序，每輪把較大值往後移\n            for(int j = 0; j < n-1-i; j++) { // 比較尚未排好的相鄰兩節\n                if(a[j] > a[j+1]) { // 左邊比右邊大，就需要交換\n                    int temp = a[j]; // 暫存左邊車廂\n                    a[j] = a[j+1]; // 把右邊較小車廂放到左邊\n                    a[j+1] = temp; // 把暫存的較大車廂放到右邊\n                    sum++; // 每次相鄰交換計一次\n                } // 完成這對車廂的比較\n            } // 這一輪最大車廂已移到後面\n        } // 全部車廂已排好\n        cout << \"Optimal train swapping takes \" << sum << \" swaps.\\n\"; // 印指定句型\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/2/299.html",
      "sample": {
        "input": "3\n3\n1 3 2\n4\n4 3 2 1\n2\n2 1\n",
        "output": "Optimal train swapping takes 1 swaps.\nOptimal train swapping takes 6 swaps.\nOptimal train swapping takes 1 swaps.\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n3\n1 3 2\n",
      "practiceRank": 20,
      "practiceLevel": "入門"
    },
    {
      "id": 10041,
      "title": "Vito's Family",
      "zh": "選一個住址位置，使到所有親戚住址的距離總和最小。",
      "input": "先給測試組數；每組給親戚數及門牌號碼。",
      "output": "輸出最小距離總和。",
      "idea": "排序後用中位數作為中心。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    while(t--) { // 每次處理一群親戚\n        int n, a[505]; // n 是親戚數，a 保存門牌\n        cin >> n; // 讀入親戚數\n        for(int i = 0; i < n; i++) { // 逐一讀取門牌\n            cin >> a[i]; // 存在一般陣列裡\n        } // 門牌全部讀完\n        sort(a,a+n); // 將前 n 個門牌由小到大排列\n        int middle = a[n/2], sum = 0; // 選中位數，sum 累計距離\n        for(int i = 0; i < n; i++) { // 計算每個親戚到中位數的距離\n            sum = sum + abs(a[i]-middle); // 絕對值就是兩個門牌的距離\n        } // 距離加總完畢\n        cout << sum << \"\\n\"; // 印最小距離和\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10041.html",
      "sample": {
        "input": "2\n2 2 4\n3 2 4 6\n",
        "output": "2\n4\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 21,
      "practiceLevel": "入門"
    },
    {
      "id": 10008,
      "title": "What's Cryptanalysis?",
      "zh": "統計文字中各英文字母的出現次數，不區分大小寫。",
      "input": "先給測試組數；後續文字讀到 EOF。",
      "output": "依次數遞減輸出大寫字母與數量；同次數按字母遞增。",
      "idea": "使用 26 格一般陣列計數，每次挑出次數最多且字母最小的項目。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n, count[26] = {}; // count[0] 到 count[25] 記錄 A 到 Z 的次數\n    cin >> n; // 讀取接下來有幾行文字\n    string s; // s 保存目前的一整行文字\n    getline(cin,s); // 吃掉 n 後面剩下的換行\n    for(int i = 0; i < n; i++) { // 依序處理 n 行\n        getline(cin,s); // 讀一整行，空格也保留\n        for(int j = 0; j < (int)s.size(); j++) { // 檢查這行每個字元\n            char c = toupper((unsigned char)s[j]); // 小寫先轉大寫\n            if(c >= 'A' && c <= 'Z') { // 只統計英文字母\n                count[c-'A']++; // 把字母換成 0 到 25 的索引後加 1\n            } // 其他標點或空白不計算\n        } // 這一行統計完畢\n    } // 全部文字統計完畢\n    for(int i = 0; i < 26; i++) { // 最多輸出 26 種字母\n        int best = 0; // best 是本輪出現次數最多的字母索引\n        for(int j = 1; j < 26; j++) { // 從 A 到 Z 比較次數\n            if(count[j] > count[best]) { // 只有嚴格較多才替換，同次數保留較早字母\n                best = j; // 更新本輪要輸出的字母\n            } // 完成這個字母的比較\n        } // 找到尚未輸出的最高頻字母\n        if(count[best] == 0) { // 剩下的字母都沒出現\n            break; // 不必再輸出\n        } // 仍有字母才往下處理\n        cout << char('A'+best) << \" \" << count[best] << \"\\n\"; // 印字母和次數\n        count[best] = 0; // 這個字母已輸出，清成 0 避免重複印\n    } // 統計結果輸出完畢\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10008.html",
      "sample": {
        "input": "1\nBanana\n",
        "output": "A 3\nN 2\nB 1\n",
        "source": "自編練習測資"
      },
      "practiceRank": 22,
      "practiceLevel": "入門"
    },
    {
      "id": 10062,
      "title": "Tell me the frequencies!",
      "zh": "每一行文字各自統計 ASCII 字元頻率；不同輸入行不可合併計數。",
      "input": "讀取文字直到 EOF，每行是一組獨立資料；行尾換行不計入。每行最多 1000 個字元。",
      "output": "依頻率遞增輸出 ASCII 碼及次數；同頻率時 ASCII 碼遞減；組間空一行。",
      "idea": "用一般陣列保存 ASCII 次數，頻率由小到大、ASCII 碼由大到小輸出。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string s; // 每次保存一整行文字\n    bool first = true; // 用來控制不同組結果中間的空行\n    while(getline(cin,s)) { // 每行獨立計數，一直讀到 EOF\n        int count[128] = {}; // 這一行重新把所有 ASCII 計數歸零\n        for(int i = 0; i < (int)s.size(); i++) { // 逐一處理本行字元\n            count[(unsigned char)s[i]]++; // 用字元的 ASCII 碼當陣列索引\n        } // 本行次數統計完畢\n        if(!first) { // 第二組之後，需要先印空白行\n            cout << \"\\n\"; // 不同輸入行的結果用空行隔開\n        } // 第一組前不印空行\n        first = false; // 後續都不再是第一組\n        for(int frequency = 1; frequency <= (int)s.size(); frequency++) { // 頻率由小到大\n            for(int c = 127; c >= 32; c--) { // 相同頻率時 ASCII 碼由大到小\n                if(count[c] == frequency) { // 只輸出正好等於本輪頻率的字元\n                    cout << c << \" \" << count[c] << \"\\n\"; // 印 ASCII 碼和次數\n                } // 完成這個字元的比較\n            } // 這個頻率的字元全部輸出\n        } // 本行結果輸出完成\n    } // 繼續下一行文字\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10062.html",
      "sample": {
        "input": "AAABBC\n122333\n",
        "output": "67 1\n66 2\n65 3\n\n49 1\n50 2\n51 3\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "Hello World!\n",
      "practiceRank": 23,
      "practiceLevel": "入門"
    },
    {
      "id": 10057,
      "title": "A mid-summer night's dream",
      "zh": "找整數 A，使所有 |xi − A| 的總和最小。可能的 A 位於排序後兩個中間值之間；要同時統計原資料中合格元素的個數，以及所有合格整數 A 的個數。",
      "input": "多筆輸入；每筆先給 n，再給 n 個整數。",
      "output": "依序輸出：最小的 A、原輸入中可作為 A 的元素數、可作為 A 的不同整數總數（上中位數 − 下中位數 + 1）。",
      "idea": "排序後取下中位數 lo 和上中位數 hi；數原資料中落在 [lo, hi] 的元素，第三項印 hi-lo+1。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n; // n 是資料個數\n    while(cin >> n) { // 每組先讀 n，直到 EOF\n        static int a[1000005]; // 一般整數陣列，static 避免放在較小的堆疊\n        for(int i = 0; i < n; i++) { // 讀入 n 個整數\n            cin >> a[i]; // 第 i 個資料放入 a[i]\n        } // 資料讀完\n        sort(a,a+n); // 排序後才能找中位數\n        int low = a[(n-1)/2], high = a[n/2]; // 奇數 n 時相同，偶數 n 時是兩個中間值\n        int count = 0; // 計算原資料中有幾個元素可當最佳位置\n        for(int i = 0; i < n; i++) { // 掃過每個輸入元素\n            if(a[i] >= low && a[i] <= high) { // 在兩中位數之間都能使距離和最小\n                count++; // 這個輸入元素符合，計入第二項\n            } // 完成一個元素的檢查\n        } // 元素數統計完畢\n        cout << low << \" \" << count << \" \" << high-low+1 << \"\\n\"; // 最小 A、元素數、整數 A 個數\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10057.html",
      "sample": {
        "input": "2\n10\n10\n4\n1\n2\n2\n4\n",
        "output": "10 2 1\n2 2 1\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "5\n1 2 2 3 4\n",
      "practiceRank": 24,
      "practiceLevel": "入門"
    },
    {
      "id": 11349,
      "title": "Symmetric Matrix",
      "zh": "判斷方陣是否中心對稱，且所有元素皆非負。",
      "input": "先給測試組數；每組給矩陣大小及矩陣元素。",
      "output": "輸出 Test #k: Symmetric. 或 Non-symmetric.。",
      "idea": "比較每個元素與其中心對稱位置，並檢查非負。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    for(int k = 1; k <= t; k++) { // Test 編號從 1 開始\n        char letter, equal; // 用來讀取題目中的 N 和等號\n        int n; // n 是矩陣的邊長\n        cin >> letter >> equal >> n; // 讀取像 N = 3 這樣的輸入\n        long long a[105][105]; // 一般二維陣列，矩陣元素需要較大整數\n        bool ok = true; // 先假設矩陣非負且中心對稱\n        for(int i = 0; i < n; i++) { // 逐列讀入矩陣\n            for(int j = 0; j < n; j++) { // 逐欄讀入元素\n                cin >> a[i][j]; // 把元素放入陣列\n                if(a[i][j] < 0) { // 題目規定所有元素都必須非負\n                    ok = false; // 有任何負數就不是合法對稱矩陣\n                } // 完成這個元素的非負檢查\n            } // 本列讀取完成\n        } // 矩陣全部讀完\n        for(int i = 0; i < n; i++) { // 檢查每一列\n            for(int j = 0; j < n; j++) { // 檢查每一欄\n                if(a[i][j] != a[n-1-i][n-1-j]) { // 與中心對面的元素必須相同\n                    ok = false; // 不同就不對稱\n                } // 完成這一對元素的比較\n            } // 本列的對稱檢查完成\n        } // 矩陣檢查完成\n        cout << \"Test #\" << k << \": \"; // 印案例前綴\n        if(ok) { // 非負和中心對稱都符合\n            cout << \"Symmetric.\\n\"; // 印對稱結果\n        } else { // 至少一項條件不符合\n            cout << \"Non-symmetric.\\n\"; // 印非對稱結果\n        } // 完成本組輸出\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/113/11349.html",
      "sample": {
        "input": "2\nN = 3\n5 1 3\n2 0 2\n3 1 5\nN = 3\n5 1 3\n2 0 2\n0 1 5\n",
        "output": "Test #1: Symmetric.\nTest #2: Non-symmetric.\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "2\nN = 2\n1 2\n2 1\n",
      "practiceRank": 25,
      "practiceLevel": "入門"
    },
    {
      "id": 10420,
      "title": "List of Conquests",
      "zh": "依照征服清單統計每個國家的次數。",
      "input": "先給行數 n；每行國名後接人物姓名。",
      "output": "依國名字典序輸出國名和次數。",
      "idea": "用一般字串陣列保存國名，排序後統計相同國名連續出現幾次。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n; // n 是紀錄行數\n    cin >> n; // 讀取行數\n    string country[2005], rest; // 一般陣列存國名，rest 用來略過人名\n    for(int i = 0; i < n; i++) { // 讀入每一行紀錄\n        cin >> country[i]; // 第一個單字就是國名\n        getline(cin,rest); // 同一行剩下的人名不需要統計\n    } // 國名全部讀完\n    sort(country,country+n); // 國名依字典順序排列，相同國名會連在一起\n    int i = 0; // 從第一筆未統計的國名開始\n    while(i < n) { // 還有國名就繼續\n        int j = i; // j 往後找相同國名\n        while(j < n && country[j] == country[i]) { // 這筆和目前國家相同\n            j++; // 繼續向後找\n        } // 相同國名位於 i 到 j-1，共 j-i 筆\n        cout << country[i] << \" \" << j-i << \"\\n\"; // 印國名和筆數\n        i = j; // 移到下一個不同的國家\n    } // 全部國家統計完畢\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/104/10420.html",
      "sample": {
        "input": "3\nSpain Donna Elvira\nEngland Jane Doe\nSpain Donna Anna\n",
        "output": "England 1\nSpain 2\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\nSpain Donald Duck\nSpain Mickey Mouse\nEngland Harry Potter\n",
      "practiceRank": 26,
      "practiceLevel": "進階"
    },
    {
      "id": 10235,
      "title": "Simply Emirp",
      "zh": "判斷數字是否為質數；若是，再檢查反轉後是否為不同的質數。",
      "input": "多筆正整數直到 EOF。",
      "output": "輸出 not prime、prime 或 emirp 的指定句型。",
      "idea": "試除判斷質數，並反轉整數再判斷一次。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nbool prime(int n) { // 判斷 n 是否為質數\n    if(n < 2) { // 0 和 1 都不是質數\n        return false; // 直接回傳不是質數\n    } // n 至少為 2 才需要試除\n    for(int d = 2; d*d <= n; d++) { // 因數只需試到平方根\n        if(n % d == 0) { // 找到 1 和自己以外的因數\n            return false; // n 不是質數\n        } // 不能整除就繼續下一個 d\n    } // 全部候選因數都試完\n    return true; // 沒找到因數，因此是質數\n} // 質數判斷函式結束\nint main() { // 程式從這裡開始執行\n    int n; // n 是要判斷的整數\n    while(cin >> n) { // 一直讀到 EOF\n        int x = n, reversed = 0; // x 用來拆數字，reversed 保存反轉結果\n        while(x > 0) { // 逐一拿出原數的最後一位\n            reversed = reversed*10 + x%10; // 把取出的位數接到反轉結果後面\n            x = x/10; // 去掉原數已使用的最後一位\n        } // 反轉完成\n        if(!prime(n)) { // 原數不是質數\n            cout << n << \" is not prime.\\n\"; // 直接輸出不是質數\n        } else if(reversed != n && prime(reversed)) { // 反轉後不同，且反轉數也是質數\n            cout << n << \" is emirp.\\n\"; // 這種質數稱為 emirp\n        } else { // 原數是質數，但不符合 emirp 條件\n            cout << n << \" is prime.\\n\"; // 只輸出一般質數\n        } // 完成本筆判斷\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/102/10235.html",
      "sample": {
        "input": "17\n18\n19\n179\n199\n",
        "output": "17 is emirp.\n18 is not prime.\n19 is prime.\n179 is emirp.\n199 is emirp.\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "17\n18\n19\n",
      "practiceRank": 27,
      "practiceLevel": "進階"
    },
    {
      "id": 10190,
      "title": "Divide, But Not Quite Conquer!",
      "zh": "檢查 n 能否反覆除以 m 得到 1，並輸出除法序列。",
      "input": "多筆輸入；每行 n、m，直到 EOF。",
      "output": "能成功則輸出序列，否則輸出 Boring!。",
      "idea": "確認每一步都可整除，且 m 大於 1。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    long long n, m; // n 是起始數字，m 是除數\n    while(cin >> n >> m) { // 每次讀兩個數，直到 EOF\n        long long a[70]; // 一般陣列，保存每一步的除法序列\n        int count = 0; // count 是目前序列長度\n        bool ok = true; // 先假設可以除到 1\n        if(n < 2 || m < 2) { // 起始數和除數都必須至少是 2\n            ok = false; // 這種情況不能產生合法序列\n        } else { // 合法除數才開始做除法\n            long long x = n; // 用 x 計算，保留原始 n\n            while(x > 1) { // 還沒到 1 就繼續檢查\n                a[count] = x; // 保存目前序列中的數\n                count++; // 序列長度增加\n                if(x % m != 0) { // 目前值不能被 m 整除\n                    ok = false; // 這個序列失敗\n                    break; // 不必繼續除\n                } // 可以整除才繼續\n                x = x/m; // 取得序列下一個數\n            } // 到達 1 或已失敗\n            a[count] = 1; // 合法序列最後要印 1\n            count++; // 把最後的 1 算進長度\n        } // 完成合法性判斷\n        if(!ok) { // 任一步驟不合法\n            cout << \"Boring!\\n\"; // 印指定失敗訊息\n        } else { // 序列可整除到 1\n            for(int i = 0; i < count; i++) { // 依保存順序輸出\n                if(i > 0) { // 第一個數字前不印空格\n                    cout << \" \"; // 後續數字前放一個空格\n                } // 空格處理完畢\n                cout << a[i]; // 印第 i 個序列數\n            } // 序列輸出完畢\n            cout << \"\\n\"; // 每筆答案換行\n        } // 完成本筆輸出\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/101/10190.html",
      "sample": {
        "input": "125 5\n30 3\n80 2\n81 3\n",
        "output": "125 25 5 1\nBoring!\nBoring!\n81 27 9 3 1\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "125 5\n30 3\n",
      "practiceRank": 28,
      "practiceLevel": "進階"
    },
    {
      "id": 10193,
      "title": "All You Need Is Love!",
      "zh": "判斷兩個二進位數是否有大於 1 的公因數。",
      "input": "先給測試組數；每組兩個二進位字串。",
      "output": "輸出 Pair #k: All you need is love! 或 Love is not all you need!。",
      "idea": "把字串轉成整數並計算 gcd。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    for(int k = 1; k <= t; k++) { // 案例編號從 1 開始\n        string a, b; // 用字串讀取兩個二進位數\n        cin >> a >> b; // 讀入一對二進位字串\n        int x = 0, y = 0; // x、y 保存轉成十進位後的整數\n        for(int i = 0; i < (int)a.size(); i++) { // 從左到右處理第一個字串\n            x = x*2 + a[i]-'0'; // 原值乘 2，再加目前這個二進位數字\n        } // 第一個數轉換完成\n        for(int i = 0; i < (int)b.size(); i++) { // 從左到右處理第二個字串\n            y = y*2 + b[i]-'0'; // 以相同方式轉成整數\n        } // 第二個數轉換完成\n        while(y != 0) { // Euclid 演算法：除數不是 0 就繼續\n            int r = x % y; // 保存 x 除以 y 的餘數\n            x = y; // 舊除數變成新的被除數\n            y = r; // 餘數變成新的除數\n        } // x 就是兩數的最大公因數\n        cout << \"Pair #\" << k << \": \"; // 先印案例前綴\n        if(x > 1) { // 有大於 1 的共同因數\n            cout << \"All you need is love!\\n\"; // 印成功句型\n        } else { // 兩數沒有大於 1 的共同因數\n            cout << \"Love is not all you need!\\n\"; // 印失敗句型\n        } // 完成本組輸出\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/101/10193.html",
      "sample": {
        "input": "5\n11011\n11000\n11011\n11001\n111111\n100\n1000000000\n110\n1010\n100\n",
        "output": "Pair #1: All you need is love!\nPair #2: Love is not all you need!\nPair #3: Love is not all you need!\nPair #4: All you need is love!\nPair #5: All you need is love!\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n1011\n1100\n",
      "practiceRank": 29,
      "practiceLevel": "進階"
    },
    {
      "id": 11417,
      "title": "GCD",
      "zh": "計算 1 到 n 中所有 i<j 數對的最大公因數總和。",
      "input": "多筆 n，0 結束。",
      "output": "每筆輸出 G(n)。",
      "idea": "枚舉所有數對並累加 gcd。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n; // n 是要計算的上限\n    while(cin >> n && n != 0) { // 輸入 0 結束\n        long long sum = 0; // sum 累加所有數對的最大公因數\n        for(int i = 1; i < n; i++) { // 第一個數從 1 到 n-1\n            for(int j = i+1; j <= n; j++) { // 第二個數比第一個大，避免重複數對\n                int a = i, b = j; // 複製數對，避免改掉迴圈變數\n                while(b != 0) { // Euclid 演算法計算最大公因數\n                    int r = a % b; // 先保存餘數\n                    a = b; // 除數變成下一輪被除數\n                    b = r; // 餘數變成下一輪除數\n                } // a 就是 gcd(i,j)\n                sum = sum + a; // 把這對數的 gcd 加入答案\n            } // 目前 i 對應的數對計算完畢\n        } // 全部 i<j 的數對都已加總\n        cout << sum << \"\\n\"; // 印 G(n)\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/114/11417.html",
      "sample": {
        "input": "10\n100\n500\n0\n",
        "output": "67\n13015\n442011\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\n4\n0\n",
      "practiceRank": 30,
      "practiceLevel": "進階"
    },
    {
      "id": 948,
      "title": "Fibonaccimal Base",
      "zh": "把整數表示成互不相鄰的 Fibonacci 數之和，並輸出對應的 0/1 表示。",
      "input": "先給測試組數；每組一個正整數。",
      "output": "輸出 n = Fibonacci base 字串 (fib)。",
      "idea": "由最大 Fibonacci 數向下貪心選取。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int f[50] = {1,2}; // Fibonacci 陣列，使用 1、2、3、5、8 這個版本\n    for(int i = 2; i < 45; i++) { // 提前產生足夠的 Fibonacci 數\n        f[i] = f[i-1] + f[i-2]; // 每項等於前面兩項相加\n    } // 數列準備完成，前 45 項可存進 int\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    while(t--) { // 每次轉換一個正整數\n        int n; // n 是目前尚未拆完的數值\n        cin >> n; // 讀取要轉換的整數\n        cout << n << \" = \"; // 先印原始整數和等號\n        bool start = false; // 還沒印第一個 1，先略過前導 0\n        for(int i = 44; i >= 0; i--) { // 從最大 Fibonacci 數往小的看\n            if(f[i] <= n) { // 這個 Fibonacci 數放得進剩餘數值\n                cout << '1'; // 使用這個 Fibonacci 數，所以印 1\n                n = n - f[i]; // 扣掉已使用的數\n                start = true; // 已開始輸出位元字串\n            } else if(start) { // 放不進去，但已印過第一個 1\n                cout << '0'; // 這個位置不使用，補一個 0\n            } // 尚未開始時不印前導 0\n        } // 所有 Fibonacci 位數處理完畢\n        cout << \" (fib)\\n\"; // 印指定後綴並換行\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/9/948.html",
      "sample": {
        "input": "10\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n",
        "output": "1 = 1 (fib)\n2 = 10 (fib)\n3 = 100 (fib)\n4 = 101 (fib)\n5 = 1000 (fib)\n6 = 1001 (fib)\n7 = 1010 (fib)\n8 = 10000 (fib)\n9 = 10001 (fib)\n10 = 10010 (fib)\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\n1\n2\n10\n",
      "practiceRank": 31,
      "practiceLevel": "進階"
    },
    {
      "id": 490,
      "title": "Rotating Sentences",
      "zh": "把多行文字順時針旋轉 90 度，較短行缺少的位置補空白。",
      "input": "多行文字直到 EOF。",
      "output": "逐欄輸出，每欄由原文最後一行往上讀。",
      "idea": "存下全部行，依欄、反向列順序輸出。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string a[105]; // 一般字串陣列，保存最多 100 行原文\n    int n = 0, width = 0; // n 是總行數，width 是最長行的字數\n    while(getline(cin,a[n])) { // 每次讀一整行，保留行內空格\n        width = max(width,(int)a[n].size()); // 更新最長行長度\n        n++; // 已讀入的行數加 1\n    } // 原文全部讀完\n    for(int c = 0; c < width; c++) { // 原文的每一欄會成為新的一行\n        for(int r = n-1; r >= 0; r--) { // 由原文最後一行往第一行讀\n            if(c < (int)a[r].size()) { // 這行有第 c 個字元\n                cout << a[r][c]; // 印這個位置的字元\n            } else { // 這行比較短，沒有第 c 個字元\n                cout << ' '; // 補空格，讓旋轉位置對齊\n            } // 完成一個字元位置\n        } // 這一欄已全部輸出\n        cout << \"\\n\"; // 換到旋轉後的下一行\n    } // 旋轉輸出完畢\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/4/490.html",
      "sample": {
        "input": "ABC\nDE\n",
        "output": "DA\nEB\n C\n",
        "source": "自編練習測資"
      },
      "practiceRank": 32,
      "practiceLevel": "進階"
    },
    {
      "id": 10189,
      "title": "Minesweeper",
      "zh": "為地圖中每個空格標出八個相鄰位置的地雷數量。",
      "input": "多組 n、m 及 *、. 地圖；0 0 結束。",
      "output": "輸出 Field #k: 與數字提示地圖，地圖間空一行。",
      "idea": "每個空格檢查周圍八格。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n, m, number = 0; // n 是列數，m 是欄數，number 是地圖編號\n    while(cin >> n >> m) { // 先讀地圖大小\n        if(n == 0 && m == 0) { // 0 0 表示結束\n            break; // 不處理這組\n        } // 其他尺寸都要讀入地圖\n        char a[105][105]; // 一般二維陣列，保存最多 100×100 地圖\n        for(int i = 0; i < n; i++) { // 依序讀每一列\n            cin >> a[i]; // 每列是一串不含空格的字元\n        } // 地圖讀取完畢\n        if(number > 0) { // 第二張起要在前面留空行\n            cout << \"\\n\"; // 分隔兩張地圖\n        } // 第一張前面不留空行\n        number++; // 地圖編號加 1\n        cout << \"Field #\" << number << \":\\n\"; // 印地圖標題\n        for(int i = 0; i < n; i++) { // 從上往下處理每列\n            for(int j = 0; j < m; j++) { // 從左往右處理每格\n                if(a[i][j] == '*') { // 地雷格不用計算數字\n                    cout << '*'; // 地雷照原樣輸出\n                } else { // 空格需要檢查周圍八格\n                    int count = 0; // count 是附近地雷數\n                    for(int x = i-1; x <= i+1; x++) { // 檢查上一列到下一列\n                        for(int y = j-1; y <= j+1; y++) { // 檢查左邊到右邊\n                            if(x >= 0 && x < n && y >= 0 && y < m) { // 先確認沒有超出地圖\n                                if(a[x][y] == '*') { // 這個鄰近格是地雷\n                                    count++; // 附近地雷數加 1\n                                } // 空格本身不是雷，因此不會被算進去\n                            } // 地圖外的位置直接略過\n                        } // 一列鄰近格檢查完成\n                    } // 附近所有格子檢查完成\n                    cout << count; // 印這個空格附近的地雷數\n                } // 目前這格輸出完成\n            } // 本列全部輸出完畢\n            cout << \"\\n\"; // 每一列結束換行\n        } // 本張地圖輸出完畢\n    } // 繼續讀下一張\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/101/10189.html",
      "sample": {
        "input": "4 4\n*...\n....\n.*..\n....\n3 5\n**...\n.....\n.*...\n0 0\n",
        "output": "Field #1:\n*100\n2210\n1*10\n1110\n\nField #2:\n**100\n33200\n1*100\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "4 4\n*...\n....\n.*..\n....\n0 0\n",
      "practiceRank": 33,
      "practiceLevel": "進階"
    },
    {
      "id": 10409,
      "title": "Die Game",
      "zh": "骰子初始頂面為 1、北面為 2、西面為 3，對面兩數和為 7。依 north、south、east、west 滾動，求最後頂面數字。",
      "input": "多組輸入；每組給指令數和方向，0 結束。",
      "output": "每組輸出骰子頂面點數。",
      "idea": "記住六個面的數字，依方向輪換。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n; // n 是滾動指令數\n    while(cin >> n && n != 0) { // 指令數 0 表示結束\n        int top = 1, bottom = 6, north = 2, south = 5, east = 4, west = 3; // 初始六面點數\n        for(int i = 0; i < n; i++) { // 依序執行 n 次滾動\n            string direction; // 保存這次滾動方向\n            cin >> direction; // 讀取 north、south、east 或 west\n            int oldTop = top; // 先暫存舊頂面，避免更新後找不到舊值\n            if(direction == \"north\") { // 向北滾，南面會上來\n                top = south; // 舊南面變成新頂面\n                south = bottom; // 舊底面變成新南面\n                bottom = north; // 舊北面變成新底面\n                north = oldTop; // 舊頂面變成新北面\n            } else if(direction == \"south\") { // 向南滾，北面會上來\n                top = north; // 舊北面變成新頂面\n                north = bottom; // 舊底面變成新北面\n                bottom = south; // 舊南面變成新底面\n                south = oldTop; // 舊頂面變成新南面\n            } else if(direction == \"east\") { // 向東滾，西面會上來\n                top = west; // 舊西面變成新頂面\n                west = bottom; // 舊底面變成新西面\n                bottom = east; // 舊東面變成新底面\n                east = oldTop; // 舊頂面變成新東面\n            } else { // 剩下的 west 表示向西滾\n                top = east; // 舊東面變成新頂面\n                east = bottom; // 舊底面變成新東面\n                bottom = west; // 舊西面變成新底面\n                west = oldTop; // 舊頂面變成新西面\n            } // 完成一次滾動，另外兩面不動\n        } // 所有方向指令執行完畢\n        cout << top << \"\\n\"; // 印最後的頂面點數\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/104/10409.html",
      "sample": {
        "input": "1\nnorth\n3\nnorth\neast\nsouth\n0\n",
        "output": "5\n1\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\nnorth\nwest\neast\n0\n",
      "practiceRank": 34,
      "practiceLevel": "進階"
    },
    {
      "id": 10415,
      "title": "Eb Alto Saxophone Player",
      "zh": "統計演奏曲子時十根手指各按下琴鍵的次數；持續按住不重複計數。 指法（由 1 起算）：c=2,3,4,7,8,9,10；d=2,3,4,7,8,9；e=2,3,4,7,8；f=2,3,4,7；g=2,3,4；a=2,3；b=2；C=3；D=1,2,3,4,7,8,9；E=1,2,3,4,7,8；F=1,2,3,4,7；G=1,2,3,4；A=1,2,3；B=1,2。",
      "input": "先給測試組數；每組一行音符。 一行可以是空字串，這時十個計數皆為 0。",
      "output": "輸出十個手指的按鍵次數。",
      "idea": "用音符對應按鍵表，比較前後音符的按鍵變化。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string note = \"cdefgabCDEFGAB\"; // 音符順序，與下方指法表一一對應\n    string finger[14] = { // 一般字串陣列，每列十個位置對應手指 1 到 10\n        \"0111001111\", // 小寫 c 的指法，1 代表按住\n        \"0111001110\", // 小寫 d 的指法\n        \"0111001100\", // 小寫 e 的指法\n        \"0111001000\", // 小寫 f 的指法\n        \"0111000000\", // 小寫 g 的指法\n        \"0110000000\", // 小寫 a 的指法\n        \"0100000000\", // 小寫 b 的指法\n        \"0010000000\", // 大寫 C 的指法\n        \"1111001110\", // 大寫 D 的指法\n        \"1111001100\", // 大寫 E 的指法\n        \"1111001000\", // 大寫 F 的指法\n        \"1111000000\", // 大寫 G 的指法\n        \"1110000000\", // 大寫 A 的指法\n        \"1100000000\" // 大寫 B 的指法\n    }; // 指法表設定完成\n    int t; // t 是曲目數\n    cin >> t; // 讀入曲目數\n    string song; // song 保存一首曲子\n    getline(cin,song); // 吃掉 t 後面的換行\n    while(t--) { // 每首曲子要獨立計算\n        getline(cin,song); // 讀整行，空行也是合法的空曲子\n        int count[10] = {}; // 十根手指的按下次數全部歸零\n        string old = \"0000000000\"; // 演奏前所有手指都是放開狀態\n        for(int i = 0; i < (int)song.size(); i++) { // 依序處理每個音符\n            int position = 0; // 尋找這個音符在指法表的位置\n            while(note[position] != song[i]) { // 尚未找到對應音符\n                position++; // 看下一個音符\n            } // 已找到指法表索引\n            for(int j = 0; j < 10; j++) { // 檢查十根手指\n                if(finger[position][j] == '1' && old[j] == '0') { // 從放開變成按下才計算\n                    count[j]++; // 這根手指新按下一次\n                } // 持續按住或放開都不增加次數\n            } // 十根手指檢查完成\n            old = finger[position]; // 保存現在指法，作為下一音符的上一個狀態\n        } // 整首曲子處理完畢\n        for(int i = 0; i < 10; i++) { // 按手指 1 到 10 順序輸出\n            if(i > 0) { // 第一個數字前不要印空格\n                cout << \" \"; // 後續數字用一個空格分開\n            } // 空格處理完成\n            cout << count[i]; // 印這根手指的按下次數\n        } // 十個計數輸出完畢\n        cout << \"\\n\"; // 每首曲子換一行\n    } // 繼續下一首\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/104/10415.html",
      "sample": {
        "input": "3\ncdefgab\nBAGFEDC\nCbCaDCbCbCCbCbabCCbCbabae\n",
        "output": "0 1 1 1 0 0 1 1 1 1\n1 1 1 1 0 0 1 1 1 0\n1 8 10 2 0 0 2 2 1 0\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "2\ncdefg\nCDEFG\n",
      "practiceRank": 35,
      "practiceLevel": "進階"
    },
    {
      "id": 10242,
      "title": "Fourth Point!!",
      "zh": "由平行四邊形的四個座標點找出重複頂點對應的缺失點。",
      "input": "每筆輸入四個平面座標點，直到 EOF。",
      "output": "輸出缺失點座標，三位小數。",
      "idea": "重複點是對角端點；兩個其他頂點相加減去重複點。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    double x[4], y[4]; // 四個點各自的 x、y 座標\n    cout << fixed << setprecision(3); // 座標固定印三位小數\n    while(cin >> x[0] >> y[0] >> x[1] >> y[1] >> x[2] >> y[2] >> x[3] >> y[3]) { // 一次讀四個點\n        int first = 0, second = 0; // 保存兩個重複點的位置\n        for(int i = 0; i < 4; i++) { // 選第一個點\n            for(int j = i+1; j < 4; j++) { // 只比較它後面的點\n                if(x[i] == x[j] && y[i] == y[j]) { // 兩個座標都相同就是重複點\n                    first = i; // 保存第一個重複點索引\n                    second = j; // 保存第二個重複點索引\n                } // 完成這一對檢查\n            } // 這個點和後面的點比較完畢\n        } // 已找出重複點\n        double answerX = -x[first], answerY = -y[first]; // 公式先減掉重複點一次\n        for(int i = 0; i < 4; i++) { // 找另外兩個不重複的點\n            if(i != first && i != second) { // 只加上那兩個相鄰點\n                answerX = answerX+x[i]; // 累加 x 座標\n                answerY = answerY+y[i]; // 累加 y 座標\n            } // 重複點的兩個位置都跳過\n        } // 得到兩相鄰點相加減重複點的結果\n        cout << answerX << \" \" << answerY << \"\\n\"; // 印缺少頂點的座標\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/102/10242.html",
      "sample": {
        "input": "0.000 0.000 0.000 1.000 0.000 1.000 1.000 1.000\n1.000 0.000 3.500 3.500 3.500 3.500 0.000 1.000\n1.866 0.000 3.127 3.543 3.127 3.543 1.412 3.145\n",
        "output": "1.000 0.000\n-2.500 -2.500\n0.151 -0.398\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "0 0 1 0 1 1 0 0\n",
      "practiceRank": 36,
      "practiceLevel": "進階"
    },
    {
      "id": 10642,
      "title": "Can You Solve It?",
      "zh": "格點依序走 (0,0)、(0,1)、(1,0)、(0,2)、(1,1)、(2,0)…，先依 x+y 遞增，同一條斜線依 x 遞增。求起點走到終點的步數，輸入保證可沿順序抵達。",
      "input": "先給測試組數；每組給兩個座標點。",
      "output": "輸出 Case k: 兩點間的步數差。",
      "idea": "座標編號為對角線三角數加上 x。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    for(int k = 1; k <= t; k++) { // Case 編號由 1 開始\n        long long x1, y1, x2, y2; // 保存起點和終點座標\n        cin >> x1 >> y1 >> x2 >> y2; // 依序讀入兩點\n        long long d1 = x1+y1, d2 = x2+y2; // x+y 是所在對角線編號\n        long long first = d1*(d1+1)/2 + x1; // 起點前的完整對角線點數，加上本線位置\n        long long second = d2*(d2+1)/2 + x2; // 用同樣方式計算終點編號\n        cout << \"Case \" << k << \": \" << second-first << \"\\n\"; // 兩個編號相減就是行走步數\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/106/10642.html",
      "sample": {
        "input": "3\n0 0 0 1\n0 0 1 0\n0 0 0 2\n",
        "output": "Case 1: 1\nCase 2: 2\nCase 3: 3\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "2\n0 0 1 1\n1 1 2 2\n",
      "practiceRank": 37,
      "practiceLevel": "進階"
    },
    {
      "id": 10221,
      "title": "Satellites",
      "zh": "根據高度和圓心角，計算衛星之間的弧長及直線距離。 地球半徑用 6440 km，使用不大於 180° 的較小夾角。",
      "input": "每行高度、角度數值、deg 或 min，直到 EOF。",
      "output": "輸出弧長和弦長，六位小數。",
      "idea": "先把角度換成度，再用圓弧與弦長公式。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    double h, angle; // h 是高度，angle 是輸入角度\n    string unit; // unit 是 deg 或 min\n    double pi = acos(-1); // pi 保存圓周率\n    cout << fixed << setprecision(6); // 固定印小數點後六位\n    while(cin >> h >> angle >> unit) { // 讀入每組高度、角度和單位\n        if(unit == \"min\") { // 角度單位是角分\n            angle = angle/60; // 60 角分等於 1 度\n        } // 轉換後統一以度表示\n        angle = fmod(angle,360); // 去掉完整的 360 度圈數\n        if(angle > 180) { // 超過半圈時要取另一邊的較小夾角\n            angle = 360-angle; // 把角度改成不大於 180 度\n        } // 較小夾角已準備好\n        double r = 6440+h; // 衛星軌道半徑等於地球半徑加高度\n        double rad = angle*pi/180; // 把度轉成公式需要的弧度\n        double arc = r*rad; // 弧長公式：半徑乘弧度\n        double chord = 2*r*sin(rad/2); // 弦長公式：2r 乘上半角的正弦\n        cout << arc << \" \" << chord << \"\\n\"; // 依序印弧長和弦長\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/102/10221.html",
      "sample": {
        "input": "500 30 deg\n700 60 min\n200 45 deg\n",
        "output": "3633.775503 3592.408346\n124.616509 124.614927\n5215.043805 5082.035982\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "500 90 deg\n100 180 min\n",
      "practiceRank": 38,
      "practiceLevel": "進階"
    },
    {
      "id": 10056,
      "title": "What is the Probability?",
      "zh": "n 位玩家輪流抽籤，每次抽中者獲勝，求第 i 位玩家獲勝的機率。",
      "input": "先給測試組數；每組給 n、抽中機率 p、玩家編號 i。",
      "output": "每組輸出機率，四位小數。",
      "idea": "第 i 位要先等前面 i-1 位失敗，後續回合形成等比級數。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    cout << fixed << setprecision(4); // 所有機率固定印四位小數\n    while(t--) { // 一次處理一組玩家\n        int n, i; // n 是玩家數，i 是指定玩家的編號\n        double p; // p 是每次抽中的機率\n        cin >> n >> p >> i; // 按 n、p、i 的順序讀取\n        double answer = 0; // 若 p 是 0，答案直接保持 0\n        if(p > 0) { // 有機會抽中才使用機率公式\n            double q = 1-p, total = 0, chance = 1; // q 是失敗機率，chance 先從 q 的 0 次方開始\n            for(int j = 0; j < n; j++) { // 把一輪中各玩家的相對勝率全部加起來\n                total = total + chance; // 累計 1、q、q 的平方，一直到 q 的 n-1 次方\n                chance = chance*q; // 下一個玩家前面會多一人失敗，所以再乘 q\n            } // total 就是所有玩家的相對勝率總和\n            answer = pow(q,i-1)/total; // 第 i 人的相對勝率除以總和，即最終勝率\n        } // 完成機率計算\n        cout << answer << \"\\n\"; // 印指定玩家的勝率\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10056.html",
      "sample": {
        "input": "2\n2 0.166666 1\n2 0.166666 2\n",
        "output": "0.5455\n0.4545\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "2\n10 0.5 1\n10 0.5 2\n",
      "practiceRank": 39,
      "practiceLevel": "挑戰"
    },
    {
      "id": 10268,
      "title": "498-bis",
      "zh": "計算多項式在 x 點的導數值。",
      "input": "每筆資料兩行：x，及由最高次到常數項的係數；直到 EOF。",
      "output": "每筆輸出導數值。",
      "idea": "逐個讀係數，以兩個變數更新多項式值與導數值，不需保存整行係數陣列。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    long long x; // x 是要求導數值的位置\n    string s; // s 保存一整行係數\n    while(cin >> x) { // 每組先讀 x，直到 EOF\n        getline(cin,s); // 吃掉 x 後面的換行\n        getline(cin,s); // 讀取由高次到常數項的整行係數\n        stringstream input(s); // 把這一行當成小型輸入，才能知道它何時結束\n        long long value = 0, derivative = 0, coefficient; // 保存原多項式與導數的目前值\n        while(input >> coefficient) { // 依序讀每個係數，不需要動態容器\n            derivative = derivative*x + value; // 新導數值等於舊導數乘 x 加舊多項式值\n            value = value*x + coefficient; // Horner 法更新原多項式值\n        } // 所有係數算完，derivative 就是答案\n        cout << derivative << \"\\n\"; // 印在 x 處的導數值\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/102/10268.html",
      "sample": {
        "input": "7\n1 -1\n2\n1 1 1\n",
        "output": "1\n5\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "2\n1 2 3\n",
      "practiceRank": 40,
      "practiceLevel": "挑戰"
    },
    {
      "id": 10093,
      "title": "An Easy Problem!",
      "zh": "給一個 0-9、A-Z、a-z 組成的數字，找出使該數字可被 base-1 整除的最小進位制。",
      "input": "每行一個以 0–9、A–Z、a–z 表示的整數，讀到 EOF；處理可能的正負號時不把符號當成數字。",
      "output": "輸出最小進位制；若沒有則輸出 such number is impossible!",
      "idea": "利用數字總和對 base-1 取餘數的特性。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    string s; // 用字串保存整個數字，避免數值太大\n    while(cin >> s) { // 每筆讀一個數字字串，直到 EOF\n        int sum = 0, largest = 0; // sum 是各位值總和，largest 是最大位數值\n        for(int i = 0; i < (int)s.size(); i++) { // 檢查每一個字元\n            char c = s[i]; // 取出目前字元\n            int value; // value 保存這一位的數值\n            if(c >= '0' && c <= '9') { // 十進位數字字元\n                value = c-'0'; // 轉成 0 到 9\n            } else if(c >= 'A' && c <= 'Z') { // 大寫字母\n                value = c-'A'+10; // 轉成 10 到 35\n            } else if(c >= 'a' && c <= 'z') { // 小寫字母\n                value = c-'a'+36; // 轉成 36 到 61\n            } else { // 例如數字前面的正負號\n                continue; // 跳過符號，不納入數字總和\n            } // 已得到這一位的數值\n            sum = sum + value; // 累加各位的數值\n            largest = max(largest,value); // 更新最大的位數值\n        } // 全部位數處理完畢\n        int base = max(2,largest+1); // 底數至少是 2，且必須大於最大位數值\n        while(base <= 62 && sum % (base-1) != 0) { // 各位和需能被 base-1 整除\n            base++; // 不符合就測試下一個底數\n        } // 找到第一個可用底數，或已超過 62\n        if(base <= 62) { // 題目允許的底數內找到答案\n            cout << base << \"\\n\"; // 印最小可用底數\n        } else { // 2 到 62 都沒有答案\n            cout << \"such number is impossible!\\n\"; // 印題目指定訊息\n        } // 完成本筆輸出\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/100/10093.html",
      "sample": {
        "input": "3\n5\nA\n",
        "output": "4\n6\n11\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n10\nA\n",
      "practiceRank": 41,
      "practiceLevel": "挑戰"
    },
    {
      "id": 11063,
      "title": "B2-Sequence",
      "zh": "檢查遞增正整數列中，所有兩項之和是否都不重複。",
      "input": "多組資料直到 EOF；每組先讀 N，再讀 N 個整數。空行可忽略，沒有 0 結束標記。",
      "output": "每組輸出 Case #k: It is a B2-Sequence. 或 Case #k: It is not a B2-Sequence.，並在每組後輸出空白行。",
      "idea": "用一般整數陣列保存數列，再用布林陣列記錄兩兩和是否出現過。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int n, number = 0; // n 是數列長度，number 是案例編號\n    while(cin >> n) { // 每組先讀 n，直到 EOF\n        int a[105]; // 一般陣列保存最多 100 個數\n        bool seen[20005] = {}; // 原題每個數不超過 10000，兩數和最多 20000\n        bool ok = true; // 先假設符合 B2 條件\n        for(int i = 0; i < n; i++) { // 依序讀入數列\n            cin >> a[i]; // 保存第 i 個值\n            if(a[i] <= 0) { // B2 數列必須全是正數\n                ok = false; // 有零或負數就不符合\n            } // 繼續讀完全部數字\n            if(i > 0 && a[i] <= a[i-1]) { // 必須嚴格遞增，不能相等\n                ok = false; // 順序不符合也判定失敗\n            } // 完成這個元素的檢查\n        } // 數列讀取完成\n        for(int i = 0; i < n; i++) { // 選第一個加數\n            for(int j = i; j < n; j++) { // j 從 i 開始，允許同一元素加自己\n                int sum = a[i]+a[j]; // 算這一對數的和\n                if(sum < 0 || sum > 20000) { // 防止不合法數值當成陣列索引\n                    ok = false; // 超出題目範圍就判定不符合\n                } else if(seen[sum]) { // 這個和已被另一對數使用\n                    ok = false; // 兩兩和重複就不符合 B2\n                } else { // 這個和是第一次出現\n                    seen[sum] = true; // 用一般布林陣列記錄它\n                } // 完成這一對的檢查\n            } // 目前 i 對應的所有 j 都檢查完畢\n        } // 全部數對檢查完成\n        number++; // 案例編號加 1\n        cout << \"Case #\" << number << \": It is \"; // 印固定前綴\n        if(ok) { // 全部條件都通過\n            cout << \"a B2-Sequence.\\n\\n\"; // 每組結果後需要一個空行\n        } else { // 至少有一項條件不符合\n            cout << \"not a B2-Sequence.\\n\\n\"; // 失敗句型也要留空行\n        } // 完成本組輸出\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/110/11063.html",
      "sample": {
        "input": "4\n1 2 4 8\n\n4\n3 7 10 14\n",
        "output": "Case #1: It is a B2-Sequence.\n\nCase #2: It is not a B2-Sequence.\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "4\n1 2 4 8\n0\n",
      "practiceRank": 42,
      "practiceLevel": "挑戰"
    },
    {
      "id": 11005,
      "title": "Cheapest Base",
      "zh": "計算整數在不同進位制下的數字成本，並列出最低成本進位制。",
      "input": "每組有 36 種數字成本、查詢數及多個整數。",
      "output": "輸出每個數字的最低成本進位制，並保留題目案例格式。",
      "idea": "將數字轉成各進位制，累加每個位數的成本。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    for(int k = 1; k <= t; k++) { // 案例編號從 1 開始\n        int cost[36]; // 一般陣列保存數字 0 到 35 的成本\n        for(int i = 0; i < 36; i++) { // 依序讀入 36 種數字成本\n            cin >> cost[i]; // 保存數字 i 的印製成本\n        } // 成本表讀取完畢\n        if(k > 1) { // 第二組之後前面要空一行\n            cout << \"\\n\"; // 分隔案例\n        } // 第一組前不空行\n        cout << \"Case \" << k << \":\\n\"; // 印案例標題\n        int q; // q 是查詢數\n        cin >> q; // 讀入查詢數\n        while(q--) { // 每次計算一個整數的最低成本底數\n            int n; // n 是要轉換的十進位數字\n            cin >> n; // 讀入查詢數字\n            int total[37] = {}, best = INT_MAX; // total[b] 記錄 b 進位總成本\n            for(int base = 2; base <= 36; base++) { // 測試所有合法底數\n                int x = n; // 複製 n，避免破壞之後要印的原數\n                do { // 即使 n 是 0，也必須計算數字 0 一次\n                    total[base] = total[base] + cost[x%base]; // 餘數是這一位的數字，累加成本\n                    x = x/base; // 去掉已處理的一位\n                } while(x > 0); // 還有高位數字就繼續\n                best = min(best,total[base]); // 更新所有底數中的最低成本\n            } // 2 到 36 進位的成本都已計算\n            cout << \"Cheapest base(s) for number \" << n << \":\"; // 印查詢前綴\n            for(int base = 2; base <= 36; base++) { // 底數由小到大輸出\n                if(total[base] == best) { // 並列最低成本的底數全部都要印\n                    cout << \" \" << base; // 每個底數前加一個空格\n                } // 成本較高的底數跳過\n            } // 最低成本底數輸出完畢\n            cout << \"\\n\"; // 每筆查詢換行\n        } // 本組查詢處理完畢\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/110/11005.html",
      "sample": {
        "input": "2\n10 8 12 13 15 13 13 16 9\n11 18 24 21 23 23 23 13 15\n17 33 21 23 27 26 27 19 4\n22 18 30 30 24 16 26 21 21\n5\n98329921\n12345\n800348\n14\n873645\n1 1 1 1 1 1 1 1 1\n1 1 1 1 1 1 1 1 1\n1 1 1 1 1 1 1 1 1\n1 1 1 1 1 1 1 1 1\n4\n0\n1\n10\n100\n",
        "output": "Case 1:\nCheapest base(s) for number 98329921: 24\nCheapest base(s) for number 12345: 13 31\nCheapest base(s) for number 800348: 31\nCheapest base(s) for number 14: 13\nCheapest base(s) for number 873645: 22\n\nCase 2:\nCheapest base(s) for number 0: 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36\nCheapest base(s) for number 1: 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36\nCheapest base(s) for number 10: 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36\nCheapest base(s) for number 100: 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1\n1\n10\n",
      "practiceRank": 43,
      "practiceLevel": "挑戰"
    },
    {
      "id": 10226,
      "title": "Hardwood Species",
      "zh": "統計各種樹木出現次數，並換算成佔全部樹木的百分比。",
      "input": "先給測試組數；每組多行樹名，空行代表該組結束。",
      "output": "樹名依字典序輸出，百分比四位小數；組間空一行。",
      "idea": "把完整樹名存入一般字串陣列，排序後計算連續相同名稱的數量。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nstring tree[1000005]; // 一般字串陣列，容量依原題最多一百萬棵樹設定\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    string s; // s 暫存讀到的文字行\n    getline(cin,s); // 吃掉組數後面的換行\n    getline(cin,s); // 吃掉題目在第一組前的空白行\n    for(int k = 0; k < t; k++) { // 每次統計一組樹木\n        int n = 0; // n 是本組讀入的樹木總數\n        while(getline(cin,s) && s != \"\") { // 一個樹名佔一行，遇到空行或 EOF 結束\n            tree[n] = s; // 把完整樹名放進一般字串陣列\n            n++; // 樹木總數增加\n        } // 這組樹名讀完\n        sort(tree,tree+n); // 按樹名的字典順序排序\n        if(k > 0) { // 第二組之後前面要空一行\n            cout << \"\\n\"; // 分隔不同案例\n        } // 第一組前不空行\n        int i = 0; // i 指向目前還沒統計的第一棵樹\n        while(i < n) { // 依序把相同樹名分成一組\n            int j = i; // j 往後找相同樹名的結尾\n            while(j < n && tree[j] == tree[i]) { // 仍是同一種樹\n                j++; // 繼續往後看\n            } // i 到 j-1 都是相同樹名\n            double percent = 100.0*(j-i)/n; // 這個樹種的棵數除以總棵數再乘 100\n            cout << tree[i] << \" \" << fixed << setprecision(4) << percent << \"\\n\"; // 印樹名和百分比\n            i = j; // 直接移到下一個不同樹種\n        } // 所有樹種輸出完成\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/102/10226.html",
      "sample": {
        "input": "1\n\nRed Alder\nAsh\nAspen\nAsh\n\n",
        "output": "Ash 50.0000\nAspen 25.0000\nRed Alder 25.0000\n",
        "source": "自編練習測資"
      },
      "practiceRank": 44,
      "practiceLevel": "挑戰"
    },
    {
      "id": 11321,
      "title": "Sort! Sort!! and Sort!!!",
      "zh": "依照除以 m 的餘數排序；餘數同分時奇數在偶數前，奇數遞減、偶數遞增。",
      "input": "多組 n、m 和 n 個整數；0 0 結束。",
      "output": "輸出 n m 及排序結果。",
      "idea": "排序比較餘數、奇偶與數值。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint m; // compare 函式和 main 都需要使用同一個除數 m\nbool compare(int a, int b) { // 回傳 true 表示 a 應該排在 b 前面\n    if(a % m != b % m) { // 第一層規則：比較除以 m 的餘數\n        return a % m < b % m; // 餘數較小的排前面，負數沿用 C++ 餘數規則\n    } // 餘數相同才繼續比較奇偶\n    bool oddA = a % 2 != 0, oddB = b % 2 != 0; // 餘數非零就是奇數，負奇數也適用\n    if(oddA != oddB) { // 一奇一偶時\n        return oddA; // a 是奇數才應排前面\n    } // 接下來兩數一定同為奇數或同為偶數\n    if(oddA) { // 兩個都是奇數\n        return a > b; // 奇數數值大的排前面\n    } // 其他情況都是偶數\n    return a < b; // 偶數數值小的排前面\n} // 比較函式結束\nint main() { // 程式從這裡開始執行\n    int n; // n 是這組數字個數，m 是全域的除數\n    while(cin >> n >> m) { // 每組先讀 n 和 m\n        cout << n << \" \" << m << \"\\n\"; // 每組都要印 n m，包含最後的 0 0\n        if(n == 0 && m == 0) { // 0 0 代表輸入結束\n            break; // 不再讀取數列\n        } // 其他情況讀入 n 個數\n        int a[10005]; // 一般陣列保存數列\n        for(int i = 0; i < n; i++) { // 逐一讀取整數\n            cin >> a[i]; // 存在 a[i]\n        } // 讀入完成\n        sort(a,a+n,compare); // 用一般比較函式排序，沒有 lambda 或動態容器\n        for(int i = 0; i < n; i++) { // 由前到後印排序結果\n            cout << a[i] << \"\\n\"; // 每個數各佔一行\n        } // 本組輸出完成\n    } // 繼續下一組\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/113/11321.html",
      "sample": {
        "input": "15 3\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n0 0\n",
        "output": "15 3\n15\n9\n3\n6\n12\n13\n7\n1\n4\n10\n11\n5\n2\n8\n14\n0 0\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "5 3\n1\n2\n3\n4\n5\n0 0\n",
      "practiceRank": 45,
      "practiceLevel": "挑戰"
    },
    {
      "id": 118,
      "title": "Mutant Flatworld Explorers",
      "zh": "機器人依照指令在格子地圖移動；走出邊界會消失並留下香味，避免後續機器人重複犯錯。",
      "input": "先給右上角座標；各機器人給起點、方向及 L/R/F 指令。",
      "output": "輸出最後座標與方向；消失者加上 LOST。",
      "idea": "用方向編號和香味格子保存狀態。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int X, Y; // X、Y 是地圖右上角座標\n    cin >> X >> Y; // 讀入地圖邊界，左下角固定是 0、0\n    bool scent[51][51] = {}; // scent[x][y] 記錄這個格子是否有香味\n    int dx[4] = {0,1,0,-1}; // 北、東、南、西移動時 x 的變化\n    int dy[4] = {1,0,-1,0}; // 北、東、南、西移動時 y 的變化\n    string dir = \"NESW\", cmd; // dir 的位置 0、1、2、3 對應四個方向\n    int x, y; // 機器人目前座標\n    char face; // 輸入給的方向字母\n    while(cin >> x >> y >> face >> cmd) { // 每次讀一台機器人和它的指令\n        int d = 0; // d 保存目前方向的編號\n        while(dir[d] != face) { // 找到輸入方向在 NESW 中的位置\n            d++; // 換下一個方向繼續比對\n        } // 已找到方向編號\n        bool lost = false; // 一開始機器人還沒有消失\n        for(int i = 0; i < (int)cmd.size(); i++) { // 按順序處理每個指令\n            if(cmd[i] == 'L') { // L 表示左轉\n                d = (d + 3) % 4; // 左轉等於方向編號減 1，再回到 0 到 3\n            } else if(cmd[i] == 'R') { // R 表示右轉\n                d = (d + 1) % 4; // 右轉等於方向編號加 1\n            } else { // 剩下的 F 表示向前走\n                int nx = x + dx[d], ny = y + dy[d]; // 先算下一格，還不要改目前位置\n                if(nx < 0 || nx > X || ny < 0 || ny > Y) { // 下一格在地圖外\n                    if(!scent[x][y]) { // 這格沒有香味保護時才會消失\n                        scent[x][y] = true; // 在消失前的格子留下香味\n                        lost = true; // 記錄這台機器人已經 LOST\n                        break; // 消失後不再執行剩下的指令\n                    } // 有香味時忽略這次危險的 F\n                } else { // 下一格在地圖裡，可以移動\n                    x = nx; // 更新 x 座標\n                    y = ny; // 更新 y 座標\n                } // 完成一次前進判斷\n            } // 完成一個指令\n        } // 所有指令處理完畢，或機器人已消失\n        cout << x << \" \" << y << \" \" << dir[d]; // 先印最後座標和方向\n        if(lost) { // 只有真的消失才加上 LOST\n            cout << \" LOST\"; // LOST 前面要有一個空格\n        } // 完成消失標記\n        cout << \"\\n\"; // 每台機器人的答案換一行\n    } // 繼續讀下一台機器人\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/1/118.html",
      "sample": {
        "input": "5 3\n1 1 E\nRFRFRFRF\n3 2 N\nFRRFLLFFRRFLL\n0 3 W\nLLFFFLFLFL\n",
        "output": "1 1 E\n3 3 N LOST\n2 3 S\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3 3\n1 1 E\nRFRFRFRF\n",
      "practiceRank": 46,
      "practiceLevel": "挑戰"
    },
    {
      "id": 10908,
      "title": "Largest Squares",
      "zh": "對每個查詢中心，找出以該格為中心且字元相同的最大正方形。",
      "input": "先給測試組數；每組給地圖大小、查詢數、字元地圖及中心座標。 座標由左上角 (0,0) 起算；r 為列、c 為欄。",
      "output": "每組先輸出 m n q，再輸出每個查詢的最大邊長。",
      "idea": "正方形從中心逐層向外擴張，直到越界或碰到不同字元。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    int t; // t 是測試組數\n    cin >> t; // 讀入組數\n    while(t--) { // 一次處理一張地圖\n        int m, n, q; // m 是列數，n 是欄數，q 是查詢數\n        cin >> m >> n >> q; // 讀取地圖大小和查詢數\n        char a[105][105]; // 一般二維字元陣列，保存地圖\n        for(int i = 0; i < m; i++) { // 逐列讀入地圖\n            cin >> a[i]; // 一列字元存入 a[i]\n        } // 地圖讀取完成\n        cout << m << \" \" << n << \" \" << q << \"\\n\"; // 原題要求先輸出這三個數\n        while(q--) { // 每次處理一個中心格\n            int r, c; // r、c 是由 0 開始的中心座標\n            cin >> r >> c; // 讀取查詢中心\n            int answer = 1; // 中心一格一定可形成邊長 1\n            for(int radius = 1; ; radius++) { // 半徑每增加 1，邊長增加 2\n                if(r-radius < 0 || r+radius >= m || c-radius < 0 || c+radius >= n) { // 方形超出地圖\n                    break; // 不可能再擴大\n                } // 方形在地圖內才檢查字元\n                bool ok = true; // 先假設新增的外圈全都相同\n                for(int i = r-radius; i <= r+radius; i++) { // 檢查左右兩條外邊\n                    if(a[i][c-radius] != a[r][c] || a[i][c+radius] != a[r][c]) { // 邊上有不同字元\n                        ok = false; // 這個方形不符合\n                    } // 完成這一列左右邊的檢查\n                } // 左右兩邊檢查完畢\n                for(int j = c-radius; j <= c+radius; j++) { // 檢查上下兩條外邊\n                    if(a[r-radius][j] != a[r][c] || a[r+radius][j] != a[r][c]) { // 邊上有不同字元\n                        ok = false; // 這個方形不符合\n                    } // 完成這一欄上下邊的檢查\n                } // 上下兩邊檢查完畢，內部已在前一輪確認\n                if(!ok) { // 外圈只要有不同字元就停止\n                    break; // 最大答案維持上一輪\n                } // 整圈相同才更新答案\n                answer = radius*2+1; // 半徑 radius 的正方形邊長\n            } // 這個中心已找到最大邊長\n            cout << answer << \"\\n\"; // 每個查詢印一行答案\n        } // 本張地圖的查詢處理完畢\n    } // 繼續下一張\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/109/10908.html",
      "sample": {
        "input": "1\n7 10 4\nabbbaaaaaa\nabbbaaaaaa\nabbbaaaaaa\naaaaaaaaaa\naaaaaaaaaa\naaccaaaaaa\naaccaaaaaa\n1 2\n2 4\n4 6\n5 2\n",
        "output": "7 10 4\n3\n1\n5\n1\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n5 5 2\n.....\n.....\n.....\n.....\n.....\n2 2\n0 0\n",
      "practiceRank": 47,
      "practiceLevel": "挑戰"
    },
    {
      "id": 10170,
      "title": "The Hotel with Infinite Rooms",
      "zh": "第一批旅客有 S 人並住宿 S 天；下一批多 1 人，也住與人數相同的天數。求從第 1 天起算的第 D 天，旅館住的是幾人團。",
      "input": "多組 S、D，直到 EOF；1 ≤ S ≤ 10000，1 ≤ D < 10^15。",
      "output": "每行輸出第 D 天入住的團體人數。",
      "idea": "人數為 g 時累計天數是 (g-S+1)×(S+g)/2；先倍增找上界，再二分搜尋最小符合者。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    long long s, d; // s 是第一團人數，d 是目標日，兩者用 long long\n    while(cin >> s >> d) { // 每次讀一組，直到 EOF\n        long long left = s, right = s; // 目標團體人數的搜尋範圍\n        while((right-s+1)*(s+right)/2 < d) { // 累計入住天數還沒到第 d 天\n            right = right*2; // 上界加倍，很快就能包含答案\n        } // 答案一定在 left 和 right 之間\n        while(left < right) { // 用二分搜尋找第一個累計天數足夠的人數\n            long long middle = (left+right)/2; // 取搜尋範圍中間值\n            long long days = (middle-s+1)*(s+middle)/2; // s 加到 middle 的等差級數和\n            if(days >= d) { // 這一團結束時已達目標日\n                right = middle; // 答案可能就是它，也可能更小\n            } else { // 這一團結束時仍未達目標日\n                left = middle+1; // 答案一定在後面更大的團體\n            } // 完成一次範圍縮小\n        } // left 等於 right，就是目標團體人數\n        cout << left << \"\\n\"; // 印第 d 天入住團體的人數\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/101/10170.html",
      "sample": {
        "input": "1 6\n3 10\n3 14\n",
        "output": "3\n5\n6\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1 1\n2 10\n",
      "practiceRank": 48,
      "practiceLevel": "挑戰"
    },
    {
      "id": 10101,
      "title": "Bangla Numbers",
      "zh": "依孟加拉數字單位輸出整數，使用 kuti、lakh、hajar、shata 等單位。",
      "input": "多筆非負整數直到 EOF。",
      "output": "每筆先印寬度 4 的案例編號，再印格式化數字。",
      "idea": "由大到小拆分單位；kuti 可遞迴出現。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nvoid show(long long n) { // 把 n 拆成 Bangla 數字，過大的 kuti 用同一函式再拆\n    if(n >= 10000000) { // 一個 kuti 是 10000000\n        show(n/10000000); // 先輸出 kuti 前面的高位，必要時可再出現 kuti\n        cout << \" kuti\"; // 高位數字後面加單位\n        n = n % 10000000; // 只留下不足一個 kuti 的餘數\n    } // kuti 部分處理完畢\n    if(n >= 100000) { // 一個 lakh 是 100000\n        cout << \" \" << n/100000 << \" lakh\"; // 印 lakh 的個數\n        n = n % 100000; // 去掉已印的 lakh\n    } // lakh 部分處理完畢\n    if(n >= 1000) { // 一個 hajar 是 1000\n        cout << \" \" << n/1000 << \" hajar\"; // 印 hajar 的個數\n        n = n % 1000; // 去掉已印的 hajar\n    } // hajar 部分處理完畢\n    if(n >= 100) { // 一個 shata 是 100\n        cout << \" \" << n/100 << \" shata\"; // 印 shata 的個數\n        n = n % 100; // 去掉已印的 shata\n    } // shata 部分處理完畢\n    if(n > 0) { // 剩下不足 100 的非零數字\n        cout << \" \" << n; // 最後的數字不需要單位\n    } // 不印多餘的零\n} // show 函式結束\nint main() { // 程式從這裡開始執行\n    long long n; // n 保存可能很大的輸入整數\n    int number = 0; // number 是案例編號\n    while(cin >> n) { // 一直讀到 EOF\n        number++; // 每筆資料的案例編號加 1\n        cout << setw(4) << number << \".\"; // 案例編號寬度 4，右邊接句點\n        if(n == 0) { // 數字 0 沒有單位可拆\n            cout << \" 0\"; // 直接輸出空格和 0\n        } else { // 非零數字交給單位拆分函式\n            show(n); // 由大到小輸出 Bangla 單位\n        } // 這個數字已輸出\n        cout << \"\\n\"; // 每筆答案換行\n    } // 繼續下一筆\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/101/10101.html",
      "sample": {
        "input": "23764\n45897458973958\n",
        "output": "   1. 23 hajar 7 shata 64\n   2. 45 lakh 89 hajar 7 shata 45 kuti 89 lakh 73 hajar 9 shata 58\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "1\n10000000\n0\n",
      "practiceRank": 49,
      "practiceLevel": "挑戰"
    }
  ]
};
