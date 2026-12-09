window.CPE_CATALOG = {
  "version": "20261209-cpe56-r31",
  "collection": "CPE56",
  "expectedCount": 56,
  "effectiveYear": 2027,
  "officialSource": "https://cpe.mcu.edu.tw/cpelist.php",
  "verifiedDate": "2026-12-09",
  "problems": [
    {
      "zh": "辨識拼錯最多一個字母的 one、two、three，輸出它代表的 1、2、3。",
      "input": "第一行 T 是單字數，接著 T 個小寫字串。 每個字都來自 one、two 或 three，長度不變且最多拼錯一個字母。",
      "output": "每個單字輸出一行整數 1、2 或 3，不加其他文字。",
      "idea": "長度五一定是 three；長度三就檢查有多少位置符合 one。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 讀需要辨識的單字數\n    while(t--) { // 逐字處理\n        string s; cin >> s; // 讀一個小寫單字\n        if(s.size()==5) cout << \"3\\n\"; // three 的長度是五，其他兩個是三\n        else { // 長度三只可能是 one 或 two\n            int same=0; string one=\"one\"; // same 記錄與 one 相同的位置數\n            for(int i=0;i<3;i++) if(s[i]==one[i]) same++; // 逐位置比較\n            if(same>=2) cout << \"1\\n\"; // 至少兩個位置正確就是 one\n            else cout << \"2\\n\"; // 其他合法情況就是 two\n        } // 結束這一層處理\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 12289,
      "cpeCode": "CPE56021",
      "category": "字串字元",
      "title": "OneTwo Three",
      "officialOrder": 5,
      "url": "https://onlinejudge.org/external/122/12289.html",
      "sample": {
        "input": "3\nowe\ntoo\ntheee\n",
        "output": "1\n2\n3\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 1,
      "practiceLevel": "基礎"
    },
    {
      "zh": "電視頻道是 0 到 99 的環，從 a 切到 b 每按一次可加一或減一，求最少按鍵次數。",
      "input": "每行兩個頻道 a、b，0 到 99。 讀到 -1 -1 結束，不輸出這組。",
      "output": "每組輸出一行最少按鍵次數。",
      "idea": "比較直接距離和繞過 99、0 接點的距離。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int a,b; // 起點與目標頻道\n    while(cin >> a >> b) { // 一次讀一組直到結束\n        if(a==-1 && b==-1) break; // -1 -1 是停止標記\n        int distance=abs(a-b); // 不繞圈的直接距離\n        cout << min(distance,100-distance) << \"\\n\"; // 另一方向只需走剩下的距離\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 12468,
      "cpeCode": "CPE56041",
      "category": "算子運算",
      "title": "Zapping",
      "officialOrder": 13,
      "url": "https://onlinejudge.org/external/124/12468.html",
      "sample": {
        "input": "3 9\n0 99\n12 27\n-1 -1\n",
        "output": "6\n1\n15\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 2,
      "practiceLevel": "基礎"
    },
    {
      "zh": "檢查每組十個人的身高，是否整組由矮到高或整組由高到矮，不能中途改變方向。",
      "input": "第一行 T 是組數，每組恰好十個整數。",
      "output": "整份輸出先印一行 Lumberjacks:。 每組再印 Ordered 或 Unordered，大小寫必須正確。",
      "idea": "同時記錄「仍可能遞增」和「仍可能遞減」兩個旗標。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; cout << \"Lumberjacks:\\n\"; // 題目要求的總標題只印一次\n    while(t--) { // 一組固定十個人\n        int a[10]; for(int i=0;i<10;i++) cin >> a[i]; // 保存身高\n        bool up=true,down=true; // 起初兩種方向都有可能\n        for(int i=1;i<10;i++) { // 比較每對相鄰的人\n            if(a[i]<a[i-1]) up=false; // 降低就不可能整組遞增\n            if(a[i]>a[i-1]) down=false; // 升高就不可能整組遞減\n        } // 結束這一層處理\n        if(up || down) cout << \"Ordered\\n\"; // 至少有一個方向成立\n        else cout << \"Unordered\\n\"; // 兩個方向都不成立\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11942,
      "cpeCode": "CPE56123",
      "category": "排序處秩",
      "title": "Lumberjack Sequencing",
      "officialOrder": 47,
      "url": "https://onlinejudge.org/external/119/11942.html",
      "sample": {
        "input": "3\n13 25 39 40 55 62 68 77 88 95\n88 62 77 20 40 10 99 56 45 36\n91 78 61 59 54 49 43 33 26 18\n",
        "output": "Lumberjacks:\nOrdered\nUnordered\nOrdered\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 3,
      "practiceLevel": "基礎"
    },
    {
      "zh": "把電話號碼中的大寫英文字母改成傳統電話按鍵的數字，其他字元保持原樣。",
      "input": "沒有測試組數，使用 getline 一直讀到 EOF。 每行可能含英文字母、數字和連字號；整行原本的格式都要保留。",
      "output": "每行輸入對應一行轉換後的電話號碼。 ABC→2、DEF→3、GHI→4、JKL→5、MNO→6、PQRS→7、TUV→8、WXYZ→9。",
      "idea": "建立 26 個字母對應的數字表，逐字查表。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    string table=\"22233344455566677778889999\"; // A 到 Z 依序對應的電話按鍵\n    string s; // 保存一整行電話號碼\n    while(getline(cin,s)) { // 讀到檔案結尾\n        for(int i=0;i<(int)s.size();i++) { // 逐字檢查\n            if(s[i]>='A' && s[i]<='Z') cout << table[s[i]-'A']; // 大寫英文字母查表轉成數字\n            else cout << s[i]; // 原本數字和符號直接印出\n        } // 結束這一層處理\n        cout << \"\\n\"; // 保留每一行的換行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10921,
      "cpeCode": "CPE56024",
      "category": "字串字元",
      "title": "Find The Telephone",
      "officialOrder": 8,
      "url": "https://onlinejudge.org/external/109/10921.html",
      "sample": {
        "input": "1-HOME-SWEET-HOME\nMY-MISERABLE-JOB\n",
        "output": "1-4663-79338-4663\n69-647372253-562\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 4,
      "practiceLevel": "基礎"
    },
    {
      "zh": "把 1 到 n 的所有整數接在一起形成大數，判斷這個大數能否被 3 整除。不需要真的建立大數。",
      "input": "第一行 T 是案例數，每組一個整數 n，1≤n≤10^9。",
      "output": "每組只印 YES 或 NO，全部使用大寫。",
      "idea": "串接大數對 3 的餘數，等於 1+2+…+n 的餘數；n 除以 3 餘 1 才不整除。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 讀組數\n    while(t--) { // 每組只需要常數時間\n        long long n; cin >> n; // n 最大十億，不建立字串\n        if(n%3==1) cout << \"NO\\n\"; // n*(n+1)/2 在這種情況不能被 3 整除\n        else cout << \"YES\\n\"; // 其他兩種餘數都能整除\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 13178,
      "cpeCode": "CPE56043",
      "category": "算子運算",
      "title": "Is it multiple of 3?",
      "officialOrder": 15,
      "url": "https://onlinejudge.org/external/131/13178.html",
      "sample": {
        "input": "3\n2\n6\n130000000\n",
        "output": "YES\nYES\nNO\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 5,
      "practiceLevel": "基礎"
    },
    {
      "zh": "把 1 到 n 依序寫在一起，統計 0 到 9 每個數字出現幾次。不是只統計 n 本身。",
      "input": "第一行 T 是組數，每組一個正整數 n，題目範圍不超過 10000。",
      "output": "每組輸出十個次數，依 0 到 9 排列，中間一個空白。 一組只佔一行。",
      "idea": "直接枚舉 1 到 n，再反覆用除十與餘十取出每位數。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 組數\n    while(t--) { // 每組重新計數\n        int n,count[10]={}; cin >> n; // 十格陣列統計各數字\n        for(int i=1;i<=n;i++) { // 依序檢查所有 1 到 n 的整數\n            int x=i; // 用副本取位，不改到迴圈變數 i\n            while(x>0) { count[x%10]++; x/=10; } // 最後一位加一，再去掉最後一位\n        } // 結束這一層處理\n        for(int d=0;d<10;d++) { if(d>0) cout << \" \"; cout << count[d]; } // 按 0 到 9 輸出\n        cout << \"\\n\"; // 一組完成換行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 1225,
      "cpeCode": "CPE56093",
      "category": "正暴窮舉",
      "title": "Digit Counting",
      "officialOrder": 35,
      "url": "https://onlinejudge.org/external/12/1225.html",
      "sample": {
        "input": "2\n3\n13\n",
        "output": "0 1 1 1 0 0 0 0 0 0\n1 6 2 2 1 1 1 1 1 1\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 6,
      "practiceLevel": "基礎"
    },
    {
      "id": 272,
      "title": "TEX Quotes",
      "zh": "將文字中交替出現的雙引號，改成 TeX 左引號和右引號。",
      "input": "多行文字直到 EOF。",
      "output": "左引號輸出兩個反引號，右引號輸出兩個單引號。",
      "idea": "用布林值切換引號方向。",
      "code": "#include <bits/stdc++.h> // 載入 C++ 常用功能，例如 cin、cout 和 sort\nusing namespace std; // 後面可以直接使用標準函式名稱\nint main() { // 程式從這裡開始執行\n    char c; // c 保存目前讀到的一個字元\n    bool left = true; // 第一個雙引號要換成左引號\n    while(cin.get(c)) { // 逐字讀取，空格和換行也會讀進來\n        if(c == '\"') { // 只轉換雙引號\n            if(left) { // 目前應該輸出左引號\n                cout << char(96) << char(96); // ASCII 96 是反引號，印兩個\n            } else { // 目前應該輸出右引號\n                cout << \"''\"; // 右引號使用兩個單引號\n            } // 完成一次引號替換\n            left = !left; // 下一個引號換成相反方向\n        } else { // 不是雙引號的字元\n            cout << c; // 包括空格和換行，全部照原樣印出\n        } // 完成這個字元的處理\n    } // 一直讀到 EOF\n    return 0; // 正常結束程式\n} // main 函式結束\n",
      "url": "https://onlinejudge.org/external/2/272.html",
      "sample": {
        "input": "\"To be or not to be,\" quoth the Bard, \"that\nis the question\".\nThe programming contestant replied: \"I must disagree.\nTo `C' or not to `C', that is The Question!\"\n",
        "output": "``To be or not to be,'' quoth the Bard, ``that\nis the question''.\nThe programming contestant replied: ``I must disagree.\nTo `C' or not to `C', that is The Question!''\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 7,
      "practiceLevel": "基礎",
      "cpeCode": "CPE56011",
      "category": "輸入格式",
      "officialOrder": 1
    },
    {
      "zh": "將字母加重複次數的壓縮字串還原，例如 A3B2 要變成 AAABB。次數可以是多位數。",
      "input": "第一行 T 是測試組數，每組讀一個字串。 每一段都是大寫字母加上十進位次數。",
      "output": "每組印 Case k: 後接解壓後的完整字串，再換行。 冒號後要留一個空白。",
      "idea": "依序讀一個字母，再把它後面的數字全部組成整數。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 測試組數\n    for(int k=1;k<=t;k++) { // 案例從 1 編號\n        string s; cin >> s; // 壓縮字串沒有空白\n        cout << \"Case \" << k << \": \"; // 先印案例前綴\n        for(int i=0;i<(int)s.size();) { // 每輪處理一個字母及其次數\n            char c=s[i++]; int n=0; // 記下字母，次數從零開始\n            while(i<(int)s.size() && isdigit(s[i])) { // 同一個字母的次數可能不只一位\n                n=n*10+s[i]-'0'; i++; // 將下一位加進十進位數量\n            } // 結束這一層處理\n            for(int j=0;j<n;j++) cout << c; // 重複輸出字母 n 次\n        } // 結束這一層處理\n        cout << \"\\n\"; // 每一個案例只佔一行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11541,
      "cpeCode": "CPE56022",
      "category": "字串字元",
      "title": "Decoding",
      "officialOrder": 6,
      "url": "https://onlinejudge.org/external/115/11541.html",
      "sample": {
        "input": "3\nA2B4D1A2\nA12\nA1B1C1D1\n",
        "output": "Case 1: AABBBBDAA\nCase 2: AAAAAAAAAAAA\nCase 3: ABCD\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 8,
      "practiceLevel": "基礎"
    },
    {
      "zh": "計算化學式的分子量。化學式只含 C、H、O、N；元素後的數字表示數量，沒有數字就算一個。",
      "input": "第一個整數 T 表示化學式筆數。 接著每組讀一個不含空白的化學式；數量可能有多位數。",
      "output": "每個化學式輸出一行分子量，固定小數點後三位。 使用題目指定原子量 C=12.01、H=1.008、O=16.00、N=14.01。",
      "idea": "遇到元素先記住重量，再把後面的數字整段讀完。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 讀化學式數量\n    while(t--) { // 每次處理一個化學式\n        string s; cin >> s; double total=0; // s 是化學式，total 是總重量\n        for(int i=0; i<(int)s.size();) { // i 會一次移過一種元素及它的數量\n            char c=s[i++]; double weight=0; // 先拿出元素字母\n            if(c=='C') weight=12.01; // 碳的原子量\n            if(c=='H') weight=1.008; // 氫的原子量\n            if(c=='O') weight=16.00; // 氧的原子量\n            if(c=='N') weight=14.01; // 氮的原子量\n            int count=0; bool hasNumber=false; // 保存數量並記錄是否真的有數字\n            while(i<(int)s.size() && isdigit(s[i])) { // 把連續的數字全部讀完\n                count=count*10+s[i]-'0'; i++; hasNumber=true; // 十進位數值的累積方式\n            } // 結束這一層處理\n            if(!hasNumber) count=1; // 沒有寫數量就是一個\n            total+=weight*count; // 將本元素的總重量加進答案\n        } // 結束這一層處理\n        cout << fixed << setprecision(3) << total << \"\\n\"; // 一律印三位小數\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 1586,
      "cpeCode": "CPE56013",
      "category": "輸入格式",
      "title": "Molar mass",
      "officialOrder": 3,
      "url": "https://onlinejudge.org/external/15/1586.html",
      "sample": {
        "input": "4\nC\nC6H5OH\nNH2CH2COOH\nC12H22O11\n",
        "output": "12.010\n94.108\n75.070\n342.296\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 9,
      "practiceLevel": "基礎"
    },
    {
      "zh": "給鏡子裡看到的十二小時制時間，找出真實時間。輸出仍使用 01 到 12 的時鐘格式。",
      "input": "第一行 T 是組數，接著每組一個 HH:MM。 小時使用十二小時制，分鐘是 00 到 59。",
      "output": "每組輸出一行 HH:MM。 小時和分鐘都補成兩位數；零點位置要寫 12，不是 00。",
      "idea": "把時間換成從 12:00 開始的分鐘數，再用 720 減去它。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 讀組數\n    while(t--) { // 每次換算一個鏡像時間\n        int h,m; char colon; cin >> h >> colon >> m; // 分別讀小時、冒號與分鐘\n        int value=(720-(h%12*60+m))%720; // 十二小時共有 720 分鐘\n        h=value/60; m=value%60; // 再拆回小時與分鐘\n        if(h==0) h=12; // 十二小時制的零要顯示為 12\n        cout << setfill('0') << setw(2) << h << \":\" << setw(2) << m << \"\\n\"; // 兩位數時間\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11650,
      "cpeCode": "CPE56031",
      "category": "日期時間",
      "title": "Mirror Clock",
      "officialOrder": 9,
      "url": "https://onlinejudge.org/external/116/11650.html",
      "sample": {
        "input": "2\n12:00\n10:09\n",
        "output": "12:00\n01:51\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 10,
      "practiceLevel": "基礎"
    },
    {
      "zh": "使用 Luhn 規則檢查十六位信用卡號：由左往右第 1、3、5…位乘二，將各位數相加，再加上其餘位數，總和可被十整除才有效。",
      "input": "第一行 T 是卡號數。 每組輸入四段四位數，必須用字串讀取，保留前導零。",
      "output": "每組只印 Valid 或 Invalid，只有第一字母大寫。",
      "idea": "將四段合併成十六字元，偶數索引位置乘二，超過九就減九。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 卡號筆數\n    while(t--) { // 每次檢查一張卡\n        string s=\"\",part; // 合併成完整十六位數字\n        for(int i=0;i<4;i++) { cin >> part; s+=part; } // 字串可保留每段的零\n        int sum=0; // 檢查碼的總和\n        for(int i=0;i<16;i++) { // 索引零對應最左邊第 1 位\n            int value=s[i]-'0'; // 字元轉數值\n            if(i%2==0) { value*=2; if(value>9) value-=9; } // 乘二後兩位數的數字和等於減九\n            sum+=value; // 加入總和\n        } // 結束這一層處理\n        if(sum%10==0) cout << \"Valid\\n\"; else cout << \"Invalid\\n\"; // 總和必須是十的倍數\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11743,
      "cpeCode": "CPE56083",
      "category": "規則模擬",
      "title": "Credit Check",
      "officialOrder": 31,
      "url": "https://onlinejudge.org/external/117/11743.html",
      "sample": {
        "input": "2\n5181 2710 9900 0012\n5181 2710 9900 0017\n",
        "output": "Invalid\nValid\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 11,
      "practiceLevel": "基礎"
    },
    {
      "zh": "先把數字的各位順序反轉，再與原數相加；若結果不是回文就繼續，輸出加法次數和最後的回文。",
      "input": "第一行 T 是組數，接著每組一個非負整數。 題目保證不到 1000 次加法就能找到答案，答案不超過 4294967295。",
      "output": "每組輸出次數與最後回文數，中間一個空白。 依 reverse-and-add 流程至少先做一次加法，再檢查結果。",
      "idea": "用除以十與取餘數反轉數字；中間運算用 long long。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nlong long reversed(long long n) { // 反轉十進位各位數字\n    long long value=0; // 反轉結果由零開始\n    while(n>0) { value=value*10+n%10; n/=10; } // 每次拿原數最後一位接到答案後面\n    return value; // 回傳反轉數\n} // 結束這一層處理\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 每次處理一個數\n        long long n; cin >> n; int count=0; // 保存目前數字與加法次數\n        do { n+=reversed(n); count++; } while(n!=reversed(n)); // 先做反轉加法，再檢查回文\n        cout << count << \" \" << n << \"\\n\"; // 印次數和最後結果\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10018,
      "cpeCode": "CPE56081",
      "category": "規則模擬",
      "title": "Reverse and Add",
      "officialOrder": 29,
      "url": "https://onlinejudge.org/external/100/10018.html",
      "sample": {
        "input": "3\n195\n265\n750\n",
        "output": "4 9339\n5 45254\n3 6666\n",
        "source": "UVA 原題範例"
      },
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
      "practiceLevel": "基礎",
      "cpeCode": "CPE56042",
      "category": "算子運算",
      "officialOrder": 14
    },
    {
      "zh": "計算一個正整數有幾種不同的質因數。同一質數出現多次只算一種。",
      "input": "每行一個整數 n，讀到 0 結束。 例如 12=2×2×3，答案是 2 種。",
      "output": "每組輸出原始 n : 種數，冒號左右各留一個空白。",
      "idea": "試除到平方根，除到一個質數時，把它的所有次方一起除掉。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    long long n; // 保存原數，輸出時仍需要\n    while(cin >> n && n!=0) { // 0 結束\n        long long x=n; int count=0; // x 用來分解，count 計算不同質數\n        for(long long p=2;p*p<=x;p++) { // 只要檢查到剩餘數的平方根\n            if(x%p==0) { // p 是一種質因數\n                count++; // 這個 p 只計數一次\n                while(x%p==0) x/=p; // 把 p 的所有次方除掉\n            } // 結束這一層處理\n        } // 結束這一層處理\n        if(x>1) count++; // 剩下大於一的數，本身是最後一種質因數\n        cout << n << \" : \" << count << \"\\n\"; // 印原數和種類數\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10699,
      "cpeCode": "CPE56051",
      "category": "質因倍數",
      "title": "Count the factors",
      "officialOrder": 17,
      "url": "https://onlinejudge.org/external/106/10699.html",
      "sample": {
        "input": "289384\n930887\n692778\n636916\n747794\n238336\n885387\n760493\n516650\n641422\n0\n",
        "output": "289384 : 3\n930887 : 2\n692778 : 5\n636916 : 4\n747794 : 3\n238336 : 3\n885387 : 2\n760493 : 2\n516650 : 3\n641422 : 3\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 14,
      "practiceLevel": "基礎"
    },
    {
      "zh": "每一列依序放 1、3、5…個連續奇數。給某列的奇數數量 N，求該列最後三個數的和，不能真的列出全部數字。",
      "input": "每行一個奇數 N，1<N<10^9，直到 EOF。",
      "output": "每筆印最後三個奇數的和，使用 long long 避免溢位。",
      "idea": "第 k 列有 2k-1 個數，前 k 列總共有 k² 個數。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    long long n; // 列長最大接近十億，必須使用 long long\n    while(cin >> n) { // 讀到 EOF\n        long long k=(n+1)/2; // 第 k 列才有 n 個數\n        long long last=2*k*k-1; // 前 k 列共 k² 個奇數，最後是第 k² 個奇數\n        cout << 3*last-6 << \"\\n\"; // 最後三個是 last、last-2、last-4\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 913,
      "cpeCode": "CPE56102",
      "category": "二維排數",
      "title": "Joana and the Odd Numbers",
      "officialOrder": 38,
      "url": "https://onlinejudge.org/external/9/913.html",
      "sample": {
        "input": "3\n5\n7\n",
        "output": "15\n45\n87\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 15,
      "practiceLevel": "入門"
    },
    {
      "zh": "每購買三件商品，三件中最便宜的一件免費。可以自行分組，求最多能省多少錢。",
      "input": "第一行 T 是案例數。 每組先讀商品數 n，再讀 n 個價格。",
      "output": "每組只印最大折扣金額；未滿三件的最後一組沒有免費商品。",
      "idea": "將價格排序，由最貴開始每三件一組，累加每組第三貴的價格。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 每次處理一批商品\n        int n,a[20005]; cin >> n; // 商品數與價格陣列\n        for(int i=0;i<n;i++) cin >> a[i]; // 讀各商品價格\n        sort(a,a+n); // 價格由小到大排列\n        long long discount=0; // 總折扣金額\n        for(int i=n-3;i>=0;i-=3) discount+=a[i]; // 從最貴端分組，每組最便宜的那件免費\n        cout << discount << \"\\n\"; // 輸出最多省下的金額\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11369,
      "cpeCode": "CPE56122",
      "category": "排序處秩",
      "title": "Shopaholic",
      "officialOrder": 46,
      "url": "https://onlinejudge.org/external/113/11369.html",
      "sample": {
        "input": "1\n6\n400 100 200 350 300 250\n",
        "output": "400\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 16,
      "practiceLevel": "入門"
    },
    {
      "zh": "求把數列由小到大排好所需的最少相鄰交換次數，答案就是逆序對數量。",
      "input": "每組先讀 n，再讀 n 個整數，直到 EOF。",
      "output": "每組固定印 Minimum exchange operations : X，其中 X 是最少交換次數。",
      "idea": "兩層迴圈計算所有 i<j 且 a[i]>a[j] 的數對。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int n; // 數列長度\n    while(cin >> n) { // 組數不固定，讀到 EOF\n        int a[1005]; for(int i=0;i<n;i++) cin >> a[i]; // 一般整數陣列\n        long long count=0; // 計算逆序對\n        for(int i=0;i<n;i++) for(int j=i+1;j<n;j++) if(a[i]>a[j]) count++; // 大數在小數前面就需要一次交換消除\n        cout << \"Minimum exchange operations : \" << count << \"\\n\"; // 注意冒號前後都有空白\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10327,
      "cpeCode": "CPE56121",
      "category": "排序處秩",
      "title": "Flip Sort",
      "officialOrder": 45,
      "url": "https://onlinejudge.org/external/103/10327.html",
      "sample": {
        "input": "3\n1 2 3\n3\n2 3 1\n",
        "output": "Minimum exchange operations : 0\nMinimum exchange operations : 2\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 17,
      "practiceLevel": "入門"
    },
    {
      "zh": "找出各位數字相乘等於 n 的最小非負整數；如果不存在就輸出 -1。",
      "input": "第一行 T 是組數，每組讀一個 n。 n 本身可能很大，但答案只由 0 到 9 的數字構成。",
      "output": "每組輸出一行最小答案，不加案例文字。",
      "idea": "從 9 往下試除到 2，最後把收集到的數字由小到大排列。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 求每個 n 對應的最小整數\n        long long n; cin >> n; // 讀目標乘積\n        if(n<10) { cout << n << \"\\n\"; continue; } // 個位數本身就是最小答案，包含 0 與 1\n        string digits=\"\"; // 保存分解得到的數字\n        for(int d=9;d>=2;d--) { // 優先以大數字分解，讓位數盡量少\n            while(n%d==0) { digits+=char('0'+d); n/=d; } // 同一個數字可以使用多次\n        } // 結束這一層處理\n        if(n!=1) cout << \"-1\\n\"; // 還有無法由個位數表示的質因數\n        else { // 已成功分解\n            reverse(digits.begin(),digits.end()); // 小數字放前面，得到最小整數\n            cout << digits << \"\\n\"; // 字串輸出也不用擔心答案整數型別大小\n        } // 結束這一層處理\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 993,
      "cpeCode": "CPE56053",
      "category": "質因倍數",
      "title": "Product of digits",
      "officialOrder": 19,
      "url": "https://onlinejudge.org/external/9/993.html",
      "sample": {
        "input": "3\n1\n10\n123456789\n",
        "output": "1\n25\n-1\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 18,
      "practiceLevel": "入門"
    },
    {
      "zh": "依區塊長度解讀特殊的一進位編碼：單個 0 設定旗標 1，兩個 0 設旗標 0，更多個 0 就補上「區塊長度減二」個旗標位元。",
      "input": "以空白分隔區塊，所以一組數字可能橫跨多行。 # 表示本組編碼結束，~ 表示所有輸入結束。 二進位結果不超過 30 位。",
      "output": "每遇到 #，輸出目前二進位數的十進位值並重設狀態。 ~ 不需要輸出。",
      "idea": "每補一位 b，就用 value=value*2+b 更新，不必真的保存二進位字串。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    string block; int flag=0; long long value=0; // 保存目前區塊、旗標與答案\n    while(cin >> block && block!=\"~\") { // 用空白讀取，直到全部結束\n        if(block==\"#\") { // 一組編碼讀完\n            cout << value << \"\\n\"; value=0; flag=0; // 輸出並重設下一組\n        } else if(block.size()==1) flag=1; // 單個零把旗標改成一\n        else if(block.size()==2) flag=0; // 兩個零把旗標改成零\n        else { // 較長的區塊才真的產生位元\n            for(int i=0;i<(int)block.size()-2;i++) value=value*2+flag; // 將旗標補到二進位尾端\n        } // 結束這一層處理\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11398,
      "cpeCode": "CPE56062",
      "category": "進制基底",
      "title": "The Base-1 Number System",
      "officialOrder": 22,
      "url": "https://onlinejudge.org/external/113/11398.html",
      "sample": {
        "input": "0 0000 00 000 0 0000 #\n0 000 #\n~\n",
        "output": "27\n1\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 19,
      "practiceLevel": "入門"
    },
    {
      "zh": "將可能為負的十進位整數，轉成以 -2 為基底的表示法。每一位仍只能是 0 或 1。",
      "input": "第一行 T 是案例數，每組一個整數 n。 輸入可包含零與負數。",
      "output": "每組印 Case #k: 後接負二進位字串。 零直接印 0；其他答案不能有前導零或負號。",
      "idea": "每輪先選 0 或 1 的餘數，再以 (n-bit)/(-2) 取得下一輪的商。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 讀案例數\n    for(int k=1;k<=t;k++) { // 案例從 1 開始\n        long long n; cin >> n; string answer=\"\"; // 用 long long 讓中間運算安全\n        if(n==0) answer=\"0\"; // 零也需要一位\n        while(n!=0) { // 不斷取出最低位元\n            int bit=(n%2+2)%2; // 即使 n 是負數，也得到非負的 0 或 1\n            answer+=char('0'+bit); // 先把最低位放進字串\n            n=(n-bit)/(-2); // 扣掉本位後再除以負二\n        } // 結束這一層處理\n        reverse(answer.begin(),answer.end()); // 取位順序是由低到高，因此要反轉\n        cout << \"Case #\" << k << \": \" << answer << \"\\n\"; // 印指定格式\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11121,
      "cpeCode": "CPE56063",
      "category": "進制基底",
      "title": "Base -2",
      "officialOrder": 23,
      "url": "https://onlinejudge.org/external/111/11121.html",
      "sample": {
        "input": "4\n1\n7\n-2\n0\n",
        "output": "Case #1: 1\nCase #2: 11011\nCase #3: 10\nCase #4: 0\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 20,
      "practiceLevel": "入門"
    },
    {
      "zh": "根據今天日期和出生日期計算實歲。未到今年生日要少算一歲，生日在未來或超過 130 歲則印指定訊息。",
      "input": "第一行 T 表示案例數。 每組依序讀今天日期、出生日期，兩者都是 DD/MM/YYYY；空白行可直接略過。",
      "output": "每組先印 Case #k:。 出生日期晚於今天印 Invalid birth date；實歲大於 130 印 Check birth date；其餘印年齡。",
      "idea": "先比較完整日期，再計算年差並檢查生日是否已過。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    for(int k=1;k<=t;k++) { // 依序編號\n        int d,m,y,bd,bm,by; char slash; // 今天及生日的年月日\n        cin >> d >> slash >> m >> slash >> y; // 讀今天 DD/MM/YYYY\n        cin >> bd >> slash >> bm >> slash >> by; // 再讀出生日期\n        cout << \"Case #\" << k << \": \"; // 題目規定的案例前綴\n        if(by*10000+bm*100+bd > y*10000+m*100+d) cout << \"Invalid birth date\\n\"; // 出生日期在未來\n        else { // 生日沒有在未來才計算實歲\n            int age=y-by; // 先算年份差\n            if(m<bm || (m==bm && d<bd)) age--; // 今年生日還沒到，少算一歲\n            if(age>130) cout << \"Check birth date\\n\"; // 超過允許的年齡\n            else cout << age << \"\\n\"; // 合法年齡直接輸出\n        } // 結束這一層處理\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11219,
      "cpeCode": "CPE56033",
      "category": "日期時間",
      "title": "How old are you?",
      "officialOrder": 11,
      "url": "https://onlinejudge.org/external/112/11219.html",
      "sample": {
        "input": "4\n\n01/01/2007\n10/02/2007\n\n09/06/2007\n28/02/1871\n\n12/11/2007\n01/01/1984\n\n28/02/2005\n29/02/2004\n",
        "output": "Case #1: Invalid birth date\nCase #2: Check birth date\nCase #3: 23\nCase #4: 0\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 21,
      "practiceLevel": "入門"
    },
    {
      "zh": "找出目前時間之後，下一個回文時間。判斷回文時去掉冒號和最前方的零，但輸出仍固定 HH:MM。",
      "input": "第一行 T 是組數，每組讀一個二十四小時制 HH:MM。 不能把目前時間本身當答案，23:59 之後接隔天 00:00。",
      "output": "每組印下一個回文時間，固定兩位小時、冒號、兩位分鐘。",
      "idea": "每次往後加一分鐘，把 h*100+m 轉成字串後與反轉字串比較。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 讀組數\n    while(t--) { // 處理一個起始時間\n        int h,m; char colon; cin >> h >> colon >> m; // 讀小時與分鐘\n        int minutes=h*60+m; // 改成一天內的分鐘索引\n        while(true) { // 一直走到下一個回文時間\n            minutes=(minutes+1)%1440; // 先增加一分鐘，所以不會選到原時間\n            h=minutes/60; m=minutes%60; // 拆成新的小時與分鐘\n            string s=to_string(h*100+m), r=s; // 整數轉字串會自動去掉前導零\n            reverse(r.begin(),r.end()); // 反轉字串作比較\n            if(s==r) break; // 正反相同就是回文\n        } // 結束這一層處理\n        cout << setfill('0') << setw(2) << h << \":\" << setw(2) << m << \"\\n\"; // 輸出仍補成 HH:MM\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11309,
      "cpeCode": "CPE56034",
      "category": "日期時間",
      "title": "COUNTING CHAOS",
      "officialOrder": 12,
      "url": "https://onlinejudge.org/external/113/11309.html",
      "sample": {
        "input": "3\n00:00\n23:30\n14:59\n",
        "output": "00:01\n23:32\n15:51\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 22,
      "practiceLevel": "入門"
    },
    {
      "zh": "給一個合法日期和天數 K，求往後 K 天的日期。要處理月份天數、閏年及跨年。",
      "input": "第一個整數 T 是測試組數，每組兩筆資料。 先讀 yyyy-month-dd；月份是完整英文名稱，再讀 K，0<K<10000。 日期本身合法，年份從 1900 到 3000。",
      "output": "每組一行 Case k: yyyy-month-dd。 日期補成兩位數；月份保留英文全名，案例從 1 開始。",
      "idea": "每次加一天，超過月底就換月；二月用閏年規則判斷。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint monthDays(int y, int m) { // 回傳指定年份與月份的天數\n    int days[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31}; // 一般年份的各月天數\n    if(m == 2 && (y%400 == 0 || (y%4 == 0 && y%100 != 0))) return 29; // 閏年二月有 29 天\n    return days[m]; // 其他月份照表回傳\n} // 結束這一層處理\nvoid nextDay(int &y, int &m, int &d) { // 參照參數會直接更新呼叫者的年月日\n    d++; // 先往後走一天\n    if(d > monthDays(y,m)) { // 超過本月天數時換月\n        d = 1; m++; // 下個月從 1 日開始\n        if(m == 13) { m = 1; y++; } // 十二月結束後換到下一年\n    } // 結束這一層處理\n} // 結束這一層處理\nint main() { // 程式從這裡開始\n    string month[13] = {\"\",\"January\",\"February\",\"March\",\"April\",\"May\",\"June\",\"July\",\"August\",\"September\",\"October\",\"November\",\"December\"}; // 月份名稱表\n    int t; cin >> t; // 讀測試組數\n    for(int k=1; k<=t; k++) { // 逐組處理並保存案例編號\n        string s, name; int y,m=1,d,n; // 保存原字串、月份和數字日期\n        cin >> s >> n; // 讀日期與要增加的天數\n        for(int i=0; i<(int)s.size(); i++) if(s[i]=='-') s[i]=' '; // 連字號換空白方便分開讀\n        stringstream ss(s); ss >> y >> name >> d; // 取出年、英文月份及日\n        while(month[m]!=name) m++; // 找出月份編號\n        for(int i=0; i<n; i++) nextDay(y,m,d); // 確實往後走 n 天\n        cout << \"Case \" << k << \": \" << y << \"-\" << month[m] << \"-\" << setfill('0') << setw(2) << d << \"\\n\"; // 依題目格式輸出\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11356,
      "cpeCode": "CPE56012",
      "category": "輸入格式",
      "title": "Dates",
      "officialOrder": 2,
      "url": "https://onlinejudge.org/external/113/11356.html",
      "sample": {
        "input": "2\n1984-December-30\n2\n1984-October-12\n318\n",
        "output": "Case 1: 1985-January-01\nCase 2: 1985-August-26\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 23,
      "practiceLevel": "入門"
    },
    {
      "zh": "從輸入日期往後算 40 週，也就是 280 天，再依題目給定的星座日期表輸出星座。必須處理閏年。",
      "input": "第一行 N 是案例數。 每個案例是一串八位數 MMDDYYYY，前兩位月、再兩位日、最後四位年。",
      "output": "每組輸出：案例編號 MM/DD/YYYY 小寫英文星座。 月日補兩位，年份補四位；日期後空一格再印星座。",
      "idea": "重複加一天共 280 次，再用每月星座的起始日判斷。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint monthDays(int y, int m) { // 回傳指定年份與月份的天數\n    int days[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31}; // 一般年份的各月天數\n    if(m == 2 && (y%400 == 0 || (y%4 == 0 && y%100 != 0))) return 29; // 閏年二月有 29 天\n    return days[m]; // 其他月份照表回傳\n} // 結束這一層處理\nvoid nextDay(int &y, int &m, int &d) { // 參照參數會直接更新呼叫者的年月日\n    d++; // 先往後走一天\n    if(d > monthDays(y,m)) { // 超過本月天數時換月\n        d = 1; m++; // 下個月從 1 日開始\n        if(m == 13) { m = 1; y++; } // 十二月結束後換到下一年\n    } // 結束這一層處理\n} // 結束這一層處理\nint main() { // 程式從這裡開始\n    int start[13]={0,21,20,21,21,22,22,23,22,24,24,23,23}; // 各月新星座開始日，依原題表格\n    string sign[13]={\"capricorn\",\"aquarius\",\"pisces\",\"aries\",\"taurus\",\"gemini\",\"cancer\",\"leo\",\"virgo\",\"libra\",\"scorpio\",\"sagittarius\",\"capricorn\"}; // 當月起始日前沿用前一個\n    int t; cin >> t; // 案例數\n    for(int k=1;k<=t;k++) { // 逐案例計算\n        string s; cin >> s; // 日期包含前導零，所以先讀字串\n        int m=stoi(s.substr(0,2)),d=stoi(s.substr(2,2)),y=stoi(s.substr(4,4)); // 依 MMDDYYYY 拆開\n        for(int i=0;i<280;i++) nextDay(y,m,d); // 四十週等於 280 天\n        int index=m; if(d<start[m]) index=m-1; // 還沒到當月起始日就用前一星座\n        cout << k << \" \" << setfill('0') << setw(2) << m << \"/\" << setw(2) << d << \"/\" << setw(4) << y << \" \" << sign[index] << \"\\n\"; // 固定日期格式\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11947,
      "cpeCode": "CPE56032",
      "category": "日期時間",
      "title": "Cancer or Scorpio",
      "officialOrder": 10,
      "url": "https://onlinejudge.org/external/119/11947.html",
      "sample": {
        "input": "2\n01232009\n01232008\n",
        "output": "1 10/30/2009 scorpio\n2 10/29/2008 scorpio\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 24,
      "practiceLevel": "入門"
    },
    {
      "zh": "將八次到零次的九個整數係數，排成一般數學多項式。省略零項，正負號、空白、係數 1 和次方都必須照規則。",
      "input": "每組輸入九個係數，依序是 x^8 到常數項。 沒有組數或結束標記，讀到 EOF 為止。",
      "output": "每組輸出一行多項式。 第一個負項直接以 - 開頭，後面使用空白加 + 或 - 再加空白。 非常數項的係數 1 省略；x^1 寫 x，全零輸出 0。",
      "idea": "從最高次往下掃，用 first 記錄是不是第一個非零項。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int a[9]; // 九格係數，由八次方排到常數\n    while(cin >> a[0]) { // 只要還能讀第一個係數就有下一組\n        for(int i=1;i<9;i++) cin >> a[i]; // 把剩下八個係數讀完\n        bool first=true; // 還沒輸出任何非零項\n        for(int i=0;i<9;i++) { // 依次方從高到低處理\n            int c=a[i], power=8-i; // c 是係數，power 是目前次方\n            if(c==0) continue; // 零項完全略過\n            if(first) { if(c<0) cout << \"-\"; } // 第一項沒有前導空白或加號\n            else { if(c<0) cout << \" - \"; else cout << \" + \"; } // 後面的項要用空白分開符號\n            int value=abs(c); // 接下來只輸出係數的絕對值\n            if(power==0 || value!=1) cout << value; // 常數一定印係數，其他項的 1 省略\n            if(power>0) cout << \"x\"; // 非常數項需要 x\n            if(power>1) cout << \"^\" << power; // 一次方不寫 ^1\n            first=false; // 後續項都不是第一項\n        } // 結束這一層處理\n        if(first) cout << \"0\"; // 完全沒有非零項就代表零多項式\n        cout << \"\\n\"; // 每組結束換行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 392,
      "cpeCode": "CPE56014",
      "category": "輸入格式",
      "title": "Polynomial Showdown",
      "officialOrder": 4,
      "url": "https://onlinejudge.org/external/3/392.html",
      "sample": {
        "input": "0    0    0    1   22 -333    0    1   -1\n0    0    0    0    0    0  -55    5    0\n",
        "output": "x^5 + 22x^4 - 333x^3 + x - 1\n-55x^2 + 5x\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 25,
      "practiceLevel": "入門"
    },
    {
      "zh": "統計輸入整數中，有多少對互質，再利用互質比例估計 π。每一對是不同索引的兩個數，不需要約分或排序。",
      "input": "每組先給數量 n，再給 n 個正整數；n=0 結束。",
      "output": "若沒有互質數對，印 No estimate for this data set.。 否則印 sqrt(6×總對數/互質對數)，保留六位小數。",
      "idea": "兩層迴圈枚舉 i<j，以最大公因數是否為 1 判斷互質。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int n; // 一組資料內的數量\n    while(cin >> n && n!=0) { // 0 是結束標記\n        int a[100]; for(int i=0;i<n;i++) cin >> a[i]; // 一般陣列保存所有整數\n        int coprime=0, pairs=n*(n-1)/2; // pairs 是所有不同數對數量\n        for(int i=0;i<n;i++) for(int j=i+1;j<n;j++) { // 只算一次每個數對\n            int x=a[i],y=a[j]; // 以副本計算最大公因數\n            while(y!=0) { int r=x%y; x=y; y=r; } // 輾轉相除法\n            if(x==1) coprime++; // gcd 為 1 就互質\n        } // 結束這一層處理\n        if(coprime==0) cout << \"No estimate for this data set.\\n\"; // 分母不能是零\n        else cout << fixed << setprecision(6) << sqrt(6.0*pairs/coprime) << \"\\n\"; // 浮點計算估計值\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 412,
      "cpeCode": "CPE56052",
      "category": "質因倍數",
      "title": "Pi",
      "officialOrder": 18,
      "url": "https://onlinejudge.org/external/4/412.html",
      "sample": {
        "input": "5\n2\n3\n4\n5\n6\n2\n13\n39\n0\n",
        "output": "3.162278\nNo estimate for this data set.\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 26,
      "practiceLevel": "入門"
    },
    {
      "zh": "輸入一個數的質因數分解，先還原該數，再對它減一的結果重新分解，依質數由大到小輸出。",
      "input": "每組是一整行 p1 e1 p2 e2…，代表 p1^e1×p2^e2…；一行 0 結束。 每行必須獨立讀取，不能把下一行的因數讀進同一個數。",
      "output": "每組印一行質數與次方，質數由大到小，項目間一個空白，最後不加多餘空白。",
      "idea": "getline 配合 stringstream，先做整數連乘，再用試除法分解 n-1。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    string line; // 保存完整一組質因數資料\n    while(getline(cin,line) && line!=\"0\") { // 一行 0 結束\n        stringstream ss(line); long long n=1,p; int e; // n 逐步還原原始整數\n        while(ss >> p >> e) for(int i=0;i<e;i++) n*=p; // p 乘自己 e 次\n        n--; // 本題真正要分解的是原數減一\n        long long prime[100]; int power[100],count=0; // 一般陣列保存質數與其出現次數\n        for(long long d=2;d*d<=n;d++) { // 從小質因數開始試除\n            if(n%d==0) { // 找到一種因數\n                prime[count]=d; power[count]=0; // 開始記錄這個質數\n                while(n%d==0) { n/=d; power[count]++; } // 除到不能再除，取得次方\n                count++; // 這種質因數記錄完成\n            } // 結束這一層處理\n        } // 結束這一層處理\n        if(n>1) { prime[count]=n; power[count]=1; count++; } // 可能剩最後一個較大質數\n        for(int i=count-1;i>=0;i--) { // 反方向印出，所以質數由大到小\n            if(i!=count-1) cout << \" \"; // 項目之間才放空白\n            cout << prime[i] << \" \" << power[i]; // 每項是質數和次方\n        } // 結束這一層處理\n        cout << \"\\n\"; // 一組答案換行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 516,
      "cpeCode": "CPE56054",
      "category": "質因倍數",
      "title": "Prime Land",
      "officialOrder": 20,
      "url": "https://onlinejudge.org/external/5/516.html",
      "sample": {
        "input": "17 1\n5 1 2 1\n509 1 59 1\n0\n",
        "output": "2 4\n3 2\n13 1 11 1 7 1 5 1 3 1 2 1\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 27,
      "practiceLevel": "入門"
    },
    {
      "zh": "讀取兩個十六進位整數及加減符號，將它們印成固定十三位二進位，再印十進位運算結果。",
      "input": "第一行 T 是組數。 每組是十六進位字串、+ 或 -、另一個十六進位字串。",
      "output": "格式是十三位二進位 空白 運算符 空白 十三位二進位 = 十進位答案。 前導零不能省略，算式最後換行。",
      "idea": "先以十六進位轉整數，然後連續除以二填入十三格陣列。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nvoid printBits(int value) { // 將整數印成十三位二進位\n    int bit[13]; // 一般陣列保存每一位\n    for(int i=12;i>=0;i--) { bit[i]=value%2; value/=2; } // 由低位往前填\n    for(int i=0;i<13;i++) cout << bit[i]; // 從高位完整印出，包含零\n} // 結束這一層處理\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 運算組數\n    while(t--) { // 依序讀取算式\n        string a,b; char op; cin >> a >> op >> b; // 十六進位先讀字串\n        int x=stoi(a,nullptr,16), y=stoi(b,nullptr,16); // 指定基底 16，轉成一般整數\n        printBits(x); cout << \" \" << op << \" \"; // 第一個數字與運算符號\n        printBits(y); cout << \" = \"; // 第二個數字與等號\n        if(op=='+') cout << x+y; else cout << x-y; // 答案以十進位輸出\n        cout << \"\\n\"; // 每個算式換行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 446,
      "cpeCode": "CPE56061",
      "category": "進制基底",
      "title": "Kibbles n\" Bits \"n\" Bits \"n\" Bits\"",
      "officialOrder": 21,
      "url": "https://onlinejudge.org/external/4/446.html",
      "sample": {
        "input": "2\nA + 3\nAAA + BBB\n",
        "output": "0000000001010 + 0000000000011 = 13\n0101010101010 + 0101110111011 = 5733\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 28,
      "practiceLevel": "入門"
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
      "practiceRank": 29,
      "practiceLevel": "進階",
      "cpeCode": "CPE56064",
      "category": "進制基底",
      "officialOrder": 24
    },
    {
      "zh": "依題目的 Cantor 斜線順序，找第 i 個分數。此題每條斜線都由分子大到小排列，不是交替反向，也不需要約分。",
      "input": "每行一個正整數 i，一直讀到 EOF。",
      "output": "每組只印分子/分母，斜線兩側不加空白，不能將分數約分。",
      "idea": "先找到第幾條斜線，再根據該斜線內的位置算分子與分母。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    long long n; // 要查詢的第幾項\n    while(cin >> n) { // 查詢到 EOF\n        long long diagonal=1, total=1; // 第一條斜線有一項\n        while(total<n) { diagonal++; total+=diagonal; } // 累計到包含第 n 項的斜線\n        long long offset=n-(total-diagonal); // offset 是本斜線第幾項，從一開始\n        cout << diagonal-offset+1 << \"/\" << offset << \"\\n\"; // 分子逐漸減少，分母逐漸增加\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 880,
      "cpeCode": "CPE56101",
      "category": "二維排數",
      "title": "Cantor Fractions",
      "officialOrder": 37,
      "url": "https://onlinejudge.org/external/8/880.html",
      "sample": {
        "input": "6\n",
        "output": "1/3\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 30,
      "practiceLevel": "進階"
    },
    {
      "zh": "找出題目螺旋棋盤上第 n 隻螞蟻的座標。棋盤每一圈由平方數界定，不需要建立巨大二維陣列。",
      "input": "每行一個 n，0 結束；n 可達約二十億。",
      "output": "每組印 x y，中間一個空白。 座標從 1 開始，方向以原題棋盤為準。",
      "idea": "找到包住 n 的最小平方 k²，再判斷落在這圈的哪一邊；奇數圈交換兩軸。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    long long n; // 位置可能很大，用 long long 計算平方\n    while(cin >> n && n!=0) { // 0 結束\n        long long k=sqrt((long double)n); // 先估計平方根\n        while(k*k<n) k++; // 調整成向上取整的平方根\n        long long offset=n-(k-1)*(k-1),x,y; // 本圈的位置，從一開始\n        if(offset<=k) { x=offset; y=k; } // 本圈的第一條邊\n        else { x=k; y=2*k-offset; } // 本圈的第二條邊\n        if(k%2==1) swap(x,y); // 奇數圈和偶數圈方向相反\n        cout << x << \" \" << y << \"\\n\"; // 輸出座標\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10161,
      "cpeCode": "CPE56103",
      "category": "二維排數",
      "title": "Ant on a Chessboard",
      "officialOrder": 39,
      "url": "https://onlinejudge.org/external/101/10161.html",
      "sample": {
        "input": "8\n20\n25\n0\n",
        "output": "2 3\n5 4\n1 5\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 31,
      "practiceLevel": "進階"
    },
    {
      "zh": "給奇數大小的螺旋棋盤與編號 P，找出它在棋盤上的列與欄。列號由下往上增加，欄號由左往右增加。",
      "input": "每組一行 SZ P，SZ 為奇數且不超過 100000。 0 0 結束；P 可能超過 int，使用 long long。",
      "output": "固定印 Line = X, column = Y.。 逗號、空白、大小寫和句點都要保留。",
      "idea": "每圈最大的奇數平方位在右上角，由該平方倒退就能找到所在邊。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    long long size,p; // 棋盤大小及螺旋編號\n    while(cin >> size >> p && (size!=0 || p!=0)) { // 0 0 結束\n        long long side=1; // 找到包含 p 的奇數邊長\n        while(side*side<p) side+=2; // 邊長一圈增加二\n        long long radius=side/2,center=size/2+1; // 本圈半徑和整個棋盤中心\n        long long row=center+radius,col=center+radius; // 本圈最大平方在右上角\n        long long back=side*side-p,edge=side-1; // 從最大平方倒退多少格，以及每邊步數\n        if(edge!=0) { // 中心那一圈沒有邊，不需要移動\n            long long move=min(back,edge); row-=move; back-=move; // 先沿右邊往下\n            move=min(back,edge); col-=move; back-=move; // 再沿下邊往左\n            move=min(back,edge); row+=move; back-=move; // 再沿左邊往上\n            col+=back; // 最後沿上邊往右\n        } // 結束這一層處理\n        cout << \"Line = \" << row << \", column = \" << col << \".\\n\"; // 固定輸出格式\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10920,
      "cpeCode": "CPE56104",
      "category": "二維排數",
      "title": "Spiral Tap",
      "officialOrder": 40,
      "url": "https://onlinejudge.org/external/109/10920.html",
      "sample": {
        "input": "3 1\n3 3\n3 9\n5 9\n5 10\n0 0\n",
        "output": "Line = 2, column = 2.\nLine = 3, column = 1.\nLine = 3, column = 3.\nLine = 4, column = 4.\nLine = 5, column = 4.\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 32,
      "practiceLevel": "進階"
    },
    {
      "zh": "給 n 個單位立方塊，將它們排成長寬高皆為整數的長方體，求最小外表面積。不能留下空格。",
      "input": "第一行 T 是案例數，每組給正整數 n。",
      "output": "每組輸出最小表面積 2(ab+ac+bc)。 長寬高乘積必須恰好等於 n。",
      "idea": "只枚舉 a≤b≤c，第三邊由 n/(a*b) 決定。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 每次找一個體積的最佳形狀\n        int n; cin >> n; int best=INT_MAX; // n 是體積，best 保存最小面積\n        for(int a=1;a*a*a<=n;a++) { // 最短邊不超過立方根\n            for(int b=a;a*b*b<=n;b++) { // 第二邊至少是 a，且第三邊不能更短\n                if(n%(a*b)!=0) continue; // 長寬乘積必須整除體積\n                int c=n/(a*b); // 剩下的高度被唯一決定\n                best=min(best,2*(a*b+a*c+b*c)); // 比較六個面的總面積\n            } // 結束這一層處理\n        } // 結束這一層處理\n        cout << best << \"\\n\"; // 輸出最小值\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10365,
      "cpeCode": "CPE56092",
      "category": "正暴窮舉",
      "title": "Blocks",
      "officialOrder": 34,
      "url": "https://onlinejudge.org/external/103/10365.html",
      "sample": {
        "input": "5\n9\n10\n26\n27\n100\n",
        "output": "30\n34\n82\n54\n130\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 33,
      "practiceLevel": "進階"
    },
    {
      "zh": "給定正整數 S，找出所有正因數總和恰好等於 S 的最大整數 n。如果沒有這樣的 n，輸出 -1。",
      "input": "每行一個 S，1≤S≤1000；0 結束。",
      "output": "每組印 Case k: 答案，案例從 1 開始。 同一個 S 可能有多個解，必須取最大 n。",
      "idea": "先枚舉 n=1 到 1000，計算因數和，再用陣列記每個和所對應的最大 n。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int answer[1001]; fill(answer,answer+1001,-1); // -1 代表尚未找到對應整數\n    for(int n=1;n<=1000;n++) { // 因數和至少等於 n，所以查到一千已足夠\n        int sum=0; // 本整數所有正因數的和\n        for(int d=1;d<=n;d++) if(n%d==0) sum+=d; // 包含一和自己\n        if(sum<=1000) answer[sum]=n; // n 由小到大，所以後寫入的就是最大解\n    } // 結束這一層處理\n    int s,k=0; // 讀取查詢並編案例號\n    while(cin >> s && s!=0) cout << \"Case \" << ++k << \": \" << answer[s] << \"\\n\"; // 直接查表輸出\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11728,
      "cpeCode": "CPE56094",
      "category": "正暴窮舉",
      "title": "Alternate Task",
      "officialOrder": 36,
      "url": "https://onlinejudge.org/external/117/11728.html",
      "sample": {
        "input": "1\n102\n1000\n0\n",
        "output": "Case 1: 1\nCase 2: 101\nCase 3: -1\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 34,
      "practiceLevel": "進階"
    },
    {
      "zh": "計算從 n 個元素選 k 個、不考慮順序的組合數 C(n,k)。答案小於 2^31，但中間乘法需要更大的型別。",
      "input": "每行 n k，0 0 結束。 0≤k≤n，k=0 時答案是 1。",
      "output": "每組只輸出組合數，不加案例編號。",
      "idea": "先用對稱性縮小 k，再逐步乘一個分子、除一個分母。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    long long n,k; // 中間乘法使用 long long\n    while(cin >> n >> k && (n!=0 || k!=0)) { // 0 0 結束\n        k=min(k,n-k); // C(n,k)=C(n,n-k)，使用較少的步數\n        long long answer=1; // 選零個元素的方法只有一種\n        for(long long i=1;i<=k;i++) answer=answer*(n-i+1)/i; // 每一步都是整數組合數\n        cout << answer << \"\\n\"; // 每組一行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 530,
      "cpeCode": "CPE56111",
      "category": "排列組合",
      "title": "Binomial Showdown",
      "officialOrder": 41,
      "url": "https://onlinejudge.org/external/5/530.html",
      "sample": {
        "input": "4 2\n10 5\n49 6\n0 0\n",
        "output": "6\n252\n13983816\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 35,
      "practiceLevel": "進階"
    },
    {
      "zh": "列出長度 N、恰好包含 H 個 1 的所有二進位字串，按字典順序由小到大輸出。",
      "input": "第一行 T 是案例數，每組讀 N H，1≤H≤N≤16。 輸入案例間可能有空白行，使用 cin 讀整數即可略過。",
      "output": "每個結果一行，保留字串開頭的零。 案例之間空一行，但不用在最前面多印空白行。",
      "idea": "先排成所有 0 在前、1 在後，再依序取得下一個不同排列。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 測試組數\n    for(int k=0;k<t;k++) { // 逐案例產生字串\n        int n,h; cin >> n >> h; // 字串長度和一的數量\n        if(k>0) cout << \"\\n\"; // 只有案例之間需要空行\n        string s(n-h,'0'); s+=string(h,'1'); // 最小排列是零在前、一在後\n        do { cout << s << \"\\n\"; } while(next_permutation(s.begin(),s.end())); // 逐一得到下一個字典序排列\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 729,
      "cpeCode": "CPE56113",
      "category": "排列組合",
      "title": "The Hamming Distance Problem",
      "officialOrder": 43,
      "url": "https://onlinejudge.org/external/7/729.html",
      "sample": {
        "input": "1\n\n4 2\n",
        "output": "0011\n0101\n0110\n1001\n1010\n1100\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 36,
      "practiceLevel": "進階"
    },
    {
      "zh": "將輸入字串的字母重新排列，列出所有不同的排列，依字典序輸出，重複字母不能造成重複答案。",
      "input": "第一行 T 是案例數，每組一個字串，長度不超過 10。",
      "output": "每個不同排列一行，案例結束後印一個空白行。 依字元的字典順序排列，不是依輸入原順序。",
      "idea": "先排序字串，再用 next_permutation 產生下一個不同排列。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 逐字串處理\n        string s; cin >> s; // 讀原始字串\n        sort(s.begin(),s.end()); // 先從最小字典序開始\n        do { cout << s << \"\\n\"; } while(next_permutation(s.begin(),s.end())); // 每次取得下一個不同排列\n        cout << \"\\n\"; // 每組之後必須空一行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10098,
      "cpeCode": "CPE56114",
      "category": "排列組合",
      "title": "Generating Fast",
      "officialOrder": 44,
      "url": "https://onlinejudge.org/external/100/10098.html",
      "sample": {
        "input": "3\nab\nabc\nbca\n",
        "output": "ab\nba\n\nabc\nacb\nbac\nbca\ncab\ncba\n\nabc\nacb\nbac\nbca\ncab\ncba\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 37,
      "practiceLevel": "進階"
    },
    {
      "zh": "計算有多少個 cool word：至少含兩種不同字母，且每種出現過的字母，其出現次數都互不相同。",
      "input": "每組先讀單字數 n，再讀 n 個小寫單字，長度最多 30。 沒有測試組數，讀到 EOF 為止。",
      "output": "每組印 Case k: 數量，案例從 1 開始。",
      "idea": "用 26 格陣列計數，再用 31 格布林陣列檢查頻率是否重複。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int n,k=0; // n 是單字數，k 是案例編號\n    while(cin >> n) { // 一直讀到 EOF\n        int answer=0; // 本組符合條件的單字數\n        for(int i=0;i<n;i++) { // 讀每個單字\n            string s; cin >> s; int count[26]={}; // count 記錄各字母出現次數\n            for(int j=0;j<(int)s.size();j++) count[s[j]-'a']++; // 累計字母數量\n            bool used[31]={},ok=true; int kinds=0; // used 記錄某個頻率是否出現過\n            for(int j=0;j<26;j++) if(count[j]>0) { // 沒出現的字母不參與檢查\n                kinds++; if(used[count[j]]) ok=false; // 相同頻率出現第二次就不符合\n                used[count[j]]=true; // 記下這種頻率\n            } // 結束這一層處理\n            if(ok && kinds>=2) answer++; // 同時滿足頻率不同且至少兩種字母\n        } // 結束這一層處理\n        cout << \"Case \" << ++k << \": \" << answer << \"\\n\"; // 本組結果\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 12820,
      "cpeCode": "CPE56132",
      "category": "集合映對",
      "title": "Cool Word",
      "officialOrder": 50,
      "url": "https://onlinejudge.org/external/128/12820.html",
      "sample": {
        "input": "2\nada\nbbacccd\n2\nillness\na\n",
        "output": "Case 1: 1\nCase 2: 0\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 38,
      "practiceLevel": "進階"
    },
    {
      "zh": "將打亂的單字還原成字典裡所有可能的單字。每個字母的數量都必須相同，答案依字典順序排列。",
      "input": "先讀最多 100 個小寫字典單字，XXXXXX 結束字典。 接著讀查詢字，另一個 XXXXXX 結束全部輸入。",
      "output": "每個查詢列出所有符合單字，一字一行、由小到大。 若沒有答案印 NOT A VALID WORD。 每個查詢最後都印 ******。",
      "idea": "字母排序後相同，就是相同字母組成的字；用一般字串陣列存字典。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    string dictionary[105],s; int n=0; // 一般字串陣列保存字典\n    while(cin >> s && s!=\"XXXXXX\") dictionary[n++]=s; // 讀字典直到第一個結束標記\n    sort(dictionary,dictionary+n); // 原單字先按字典順序排序\n    while(cin >> s && s!=\"XXXXXX\") { // 讀所有查詢字\n        sort(s.begin(),s.end()); bool found=false; // 排序查詢的字母，準備比較\n        for(int i=0;i<n;i++) { // 依原單字排序的順序檢查字典\n            string key=dictionary[i]; sort(key.begin(),key.end()); // 複製後排序，不改掉原單字\n            if(key==s) { cout << dictionary[i] << \"\\n\"; found=true; } // 字母及數量完全相同\n        } // 結束這一層處理\n        if(!found) cout << \"NOT A VALID WORD\\n\"; // 找不到任何合法字\n        cout << \"******\\n\"; // 每一組查詢都必須有結尾標記\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 642,
      "cpeCode": "CPE56131",
      "category": "集合映對",
      "title": "Word Amalgamation",
      "officialOrder": 49,
      "url": "https://onlinejudge.org/external/6/642.html",
      "sample": {
        "input": "tarp\ngiven\nscore\nrefund\nonly\ntrap\nwork\nearn\ncourse\npepper\npart\nXXXXXX\nresco\nnfudre\naptr\nsett\noresuc\nXXXXXX\n",
        "output": "score\n******\nrefund\n******\npart\ntarp\ntrap\n******\nNOT A VALID WORD\n******\ncourse\n******\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 39,
      "practiceLevel": "進階"
    },
    {
      "zh": "比較兩個整數集合的關係：相等、其中一個是真子集、完全不相交，或部分重疊但無包含關係。",
      "input": "每兩行是一組，第一行集合 A、第二行集合 B。 每行內的整數互不相同；整份資料行數為偶數，讀到 EOF。",
      "output": "只能印以下五種之一：A is a proper subset of B、B is a proper subset of A、A equals B、A and B are disjoint、I'm confused!。",
      "idea": "逐一檢查 A 的元素是否出現在 B，求交集大小後與兩邊元素數量比較。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint a[100005],b[100005]; // 一般整數陣列放全域，保存兩個集合\nint main() { // 程式從這裡開始\n    string first,second; // 每個集合佔一整行\n    while(getline(cin,first) && getline(cin,second)) { // 兩行一起讀，空行也代表一個集合\n        int n=0,m=0; stringstream sa(first),sb(second); // 準備將整行分成整數\n        while(sa >> a[n]) n++; // 把 A 集合放進一般陣列\n        while(sb >> b[m]) m++; // 把 B 集合放進一般陣列\n        sort(b,b+m); int common=0; // B 排序後可快速搜尋\n        for(int i=0;i<n;i++) if(binary_search(b,b+m,a[i])) common++; // 統計交集元素數量\n        if(common==n && common==m) cout << \"A equals B\\n\"; // 兩個集合完全相同\n        else if(common==n) cout << \"A is a proper subset of B\\n\"; // A 全在 B 中，且 B 比較大\n        else if(common==m) cout << \"B is a proper subset of A\\n\"; // B 全在 A 中，且 A 比較大\n        else if(common==0) cout << \"A and B are disjoint\\n\"; // 完全沒有共同元素\n        else cout << \"I'm confused!\\n\"; // 部分重疊但沒有包含關係\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 496,
      "cpeCode": "CPE56133",
      "category": "集合映對",
      "title": "Simply Subsets",
      "officialOrder": 51,
      "url": "https://onlinejudge.org/external/4/496.html",
      "sample": {
        "input": "55 27\n55 27\n9 24 1995\n9 24\n1 2 3\n1 2 3 4\n1 2 3\n4 5 6\n1 2\n2 3\n",
        "output": "A equals B\nB is a proper subset of A\nA is a proper subset of B\nA and B are disjoint\nI'm confused!\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 40,
      "practiceLevel": "進階"
    },
    {
      "zh": "牌由上往下排成 1 到 n，每次丟掉最上面一張，再把新的最上面一張移到最下面，重複到剩一張。",
      "input": "每行一個 n，0 結束，n 最多 50。",
      "output": "每組兩行：Discarded cards: 後列出丟掉的牌；Remaining card: 後印最後的牌。 丟牌以逗號加空白分隔；沒有丟牌時冒號後不要多印空白。",
      "idea": "用一般陣列加 head、tail 兩個索引模擬佇列。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int n; // 起始牌數\n    while(cin >> n && n!=0) { // 0 結束\n        int q[200],head=0,tail=n; // q 保存牌堆，head 是最上面，tail 是下一個空位\n        for(int i=0;i<n;i++) q[i]=i+1; // 依序放入 1 到 n\n        cout << \"Discarded cards:\"; bool first=true; // 即使沒有丟牌也要印這一行\n        while(tail-head>1) { // 只剩一張時停止\n            if(first) cout << \" \"; else cout << \", \"; // 第一張與後續張的分隔不同\n            cout << q[head++]; first=false; // 丟掉最上面一張\n            q[tail++]=q[head++]; // 再把新的最上面一張移到底部\n        } // 結束這一層處理\n        cout << \"\\nRemaining card: \" << q[head] << \"\\n\"; // 最後剩下的牌\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10935,
      "cpeCode": "CPE56141",
      "category": "堆疊佇列",
      "title": "Throwing cards away I",
      "officialOrder": 53,
      "url": "https://onlinejudge.org/external/109/10935.html",
      "sample": {
        "input": "7\n19\n10\n6\n0\n",
        "output": "Discarded cards: 1, 3, 5, 7, 4, 2\nRemaining card: 6\nDiscarded cards: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 4, 8, 12, 16, 2, 10, 18, 14\nRemaining card: 6\nDiscarded cards: 1, 3, 5, 7, 9, 2, 6, 10, 8\nRemaining card: 4\nDiscarded cards: 1, 3, 5, 2, 6\nRemaining card: 4\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 41,
      "practiceLevel": "進階"
    },
    {
      "zh": "判斷一行小括號和中括號是否平衡。除了左右數量要一致，種類及巢狀順序也必須正確；空字串是平衡的。",
      "input": "第一行 T 是案例數，接著讀 T 個完整行，包含可能的空白行。 必須先讀掉 T 之後的換行，再使用 getline。",
      "output": "每行輸出 Yes 或 No，只有第一個字母大寫。",
      "idea": "用字元陣列作堆疊，左括號放入，右括號必須與頂端匹配。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; string s; getline(cin,s); // 讀掉組數後面殘留的換行\n    while(t--) { // 每個完整行都是一組，不能跳過空行\n        getline(cin,s); char stack[100005]; int top=0; bool ok=true; // top 代表堆疊內的字元數\n        for(int i=0;i<(int)s.size();i++) { // 由左往右檢查\n            char c=s[i]; // 目前字元\n            if(c=='(' || c=='[') stack[top++]=c; // 左括號放到頂端\n            else if(c==')' || c==']') { // 只有右括號需要配對\n                if(top==0) { ok=false; break; } // 沒有左括號可配\n                char left=stack[--top]; // 取出最近的左括號\n                if((c==')' && left!='(') || (c==']' && left!='[')) { ok=false; break; } // 種類不同\n            } // 結束這一層處理\n        } // 結束這一層處理\n        if(top!=0) ok=false; // 還有左括號未配完\n        if(ok) cout << \"Yes\\n\"; else cout << \"No\\n\"; // 輸出平衡結果\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 673,
      "cpeCode": "CPE56143",
      "category": "堆疊佇列",
      "title": "Parentheses Balance",
      "officialOrder": 55,
      "url": "https://onlinejudge.org/external/6/673.html",
      "sample": {
        "input": "3\n([])\n(([()])))\n([()[]()])()\n",
        "output": "Yes\nNo\nYes\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 42,
      "practiceLevel": "進階"
    },
    {
      "zh": "依輸入順序拼接固定長度的字，盡量讓前一段結尾和下一字開頭重疊，求最短看板長度。不能調換單字順序。",
      "input": "第一行 T 是案例數。 每組先讀單字長度 k 與單字數 n，再依順序讀 n 個長度 k 的字。",
      "output": "每組只輸出一行最短總長度，不需要印出看板本身。",
      "idea": "對相鄰單字，從最大的可能重疊長度往下試。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 逐案例計算\n        int k,n; cin >> k >> n; // k 是每個字長度，n 是字數\n        string previous,current; cin >> previous; // 第一個字完整放入看板\n        int total=k; // 初始長度就是第一個字長度\n        for(int i=1;i<n;i++) { // 處理剩下的單字\n            cin >> current; int overlap=k; // 先嘗試完全重疊\n            while(overlap>0 && previous.substr(k-overlap)!=current.substr(0,overlap)) overlap--; // 比較尾端與開頭\n            total+=k-overlap; // 沒有重疊的部分才會增加長度\n            previous=current; // 看板尾端的 k 個字元就是最新單字\n        } // 結束這一層處理\n        cout << total << \"\\n\"; // 輸出最短總長度\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11576,
      "cpeCode": "CPE56023",
      "category": "字串字元",
      "title": "Scrolling Sign",
      "officialOrder": 7,
      "url": "https://onlinejudge.org/external/115/11576.html",
      "sample": {
        "input": "2\n3 2\nCAT\nTED\n3 3\nCAT\nATE\nTEA\n",
        "output": "5\n5\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 43,
      "practiceLevel": "挑戰"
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
        "input": "4 4\n*...\n....\n.*..\n....\n3 5\n\n\n\n**...\n.....\n.*...\n0 0\n",
        "output": "Field #1:\n*100\n2210\n1*10\n1110\n\nField #2:\n**100\n33200\n1*100\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "4 4\n*...\n....\n.*..\n....\n0 0\n",
      "practiceRank": 44,
      "practiceLevel": "挑戰",
      "cpeCode": "CPE56071",
      "category": "二維寫真",
      "officialOrder": 25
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
        "input": "1\nnorth\n3\nnorth\n\n\n\neast\nsouth\n0\n",
        "output": "5\n1\n",
        "source": "UVA 原題範例"
      },
      "previousInput": "3\nnorth\nwest\neast\n0\n",
      "practiceRank": 45,
      "practiceLevel": "挑戰",
      "cpeCode": "CPE56082",
      "category": "規則模擬",
      "officialOrder": 30
    },
    {
      "zh": "在字母棋盤中尋找每個單字，可以沿水平、垂直和斜線共八個方向。忽略大小寫，輸出最靠上、再最靠左的起點。",
      "input": "第一行 T 是案例數。 每組先讀列數 m、欄數 n，再讀 m 行棋盤，接著讀查詢數 q 和 q 個單字。 棋盤最多 50×50，輸入中的空白行可略過。",
      "output": "每個查詢輸出起點的列號與欄號，皆從 1 開始。 案例之間空一行，不能輸出方向或整個單字。",
      "idea": "依列、欄順序枚舉起點，再依八方向逐字比較，第一個匹配就是答案。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    for(int test=0;test<t;test++) { // 每次處理一張棋盤\n        int m,n; cin >> m >> n; string grid[55]; // m 列 n 欄的一般字串陣列\n        for(int r=0;r<m;r++) { cin >> grid[r]; for(int c=0;c<n;c++) grid[r][c]=tolower(grid[r][c]); } // 統一小寫\n        int q; cin >> q; // 查詢單字數\n        if(test>0) cout << \"\\n\"; // 不同案例之間空一行\n        while(q--) { // 每次找一個字\n            string word; cin >> word; for(int i=0;i<(int)word.size();i++) word[i]=tolower(word[i]); // 單字也轉小寫\n            bool found=false; // 尚未找到起點\n            for(int r=0;r<m && !found;r++) for(int c=0;c<n && !found;c++) { // 先上後下、先左後右\n                for(int dr=-1;dr<=1 && !found;dr++) for(int dc=-1;dc<=1 && !found;dc++) { // 八個方向\n                    if(dr==0 && dc==0) continue; // 原地不算一個方向\n                    bool match=true; // 假設此起點與方向符合\n                    for(int i=0;i<(int)word.size();i++) { // 逐字比較\n                        int nr=r+dr*i,nc=c+dc*i; // 第 i 個字元所在位置\n                        if(nr<0 || nr>=m || nc<0 || nc>=n || grid[nr][nc]!=word[i]) { match=false; break; } // 出界或不同就失敗\n                    } // 結束這一層處理\n                    if(match) { cout << r+1 << \" \" << c+1 << \"\\n\"; found=true; } // 找到的第一個起點最優先\n                } // 結束這一層處理\n            } // 結束這一層處理\n        } // 結束這一層處理\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10010,
      "cpeCode": "CPE56072",
      "category": "二維寫真",
      "title": "Where''s Waldorf?",
      "officialOrder": 26,
      "url": "https://onlinejudge.org/external/100/10010.html",
      "sample": {
        "input": "1\n\n8 11\nabcDEFGhigg\nhEbkWalDork\nFtyAwaldORm\nFtsimrLqsrc\nbyoArBeDeyv\nKlcbqwikomk\nstrEBGadhrb\n\n\n\nyUiqlxcnBjf\n4\nWaldorf\nBambi\nBetty\nDagbert\n",
        "output": "2 5\n2 3\n1 2\n7 8\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 46,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "樓層大小必須逐層變小，且相鄰樓層顏色必須交替。正數是藍色、負數是紅色，絕對值代表大小，求最多能選幾層。",
      "input": "第一行 T 是案例數。 每組先讀 n，再讀 n 個非零整數；絕對值互不相同，n 最多 500000。",
      "output": "每組輸出最高建築的樓層數，不需要輸出選擇的樓層。",
      "idea": "按絕對值排序後，每次顏色改變就能多選一層。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint floors[500005]; // 大型一般陣列放全域，供所有案例重複使用\nbool smaller(int a,int b) { return abs(a)<abs(b); } // 比較樓層大小，不比較顏色正負\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 逐棟建築處理\n        int n; cin >> n; // 可用樓層數\n        for(int i=0;i<n;i++) cin >> floors[i]; // 使用全域一般陣列，避免大型區域陣列超過堆疊\n        sort(floors,floors+n,smaller); // 依絕對值從小到大排序\n        int count=1; // 至少能選一層\n        for(int i=1;i<n;i++) { // 同顏色連續區間只挑一層\n            if((floors[i]>0)!=(floors[i-1]>0)) count++; // 正負號改變就能增加一層\n        } // 結束這一層處理\n        cout << count << \"\\n\"; // 反過來擺放即可由大到小，層數不變\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11039,
      "cpeCode": "CPE56124",
      "category": "排序處秩",
      "title": "Building designing",
      "officialOrder": 48,
      "url": "https://onlinejudge.org/external/110/11039.html",
      "sample": {
        "input": "2\n5\n7\n-2\n6\n9\n-3\n8\n11\n-9\n2\n5\n18\n17\n-15\n4\n",
        "output": "2\n5\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 47,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "每種藥依固定間隔重複出現，列出最早的 K 次服藥事件。同時間發生時，依輸入順序的優先權排列。",
      "input": "第一行 T 是案例數。 每組先讀藥品數 n 和事件數 K，再讀 n 行「名稱 間隔」。 n≤3000、K≤10000，名稱不含空白，輸入越前面優先權越高。",
      "output": "每個事件一行「時間 名稱」，共輸出 K 行；各案例不用額外加空行。",
      "idea": "用一般陣列記每種藥下次出現時間，每輪線性找最早的一種。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    while(t--) { // 每次處理一張處方\n        int n,k; cin >> n >> k; // 藥品數與要列出的事件數\n        string name[3005]; int period[3005]; long long next[3005]; // 名稱、間隔、下一次時間\n        for(int i=0;i<n;i++) { cin >> name[i] >> period[i]; next[i]=period[i]; } // 第一次時間就是間隔\n        for(int event=0;event<k;event++) { // 依序挑出 k 次事件\n            int best=0; // 先假設第一種藥最早\n            for(int i=1;i<n;i++) if(next[i]<next[best]) best=i; // 只在嚴格更早時更換，平手保留較前者\n            cout << next[best] << \" \" << name[best] << \"\\n\"; // 印時間與名稱\n            next[best]+=period[best]; // 這種藥的下一次時間往後加一個間隔\n        } // 結束這一層處理\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 13190,
      "cpeCode": "CPE56142",
      "category": "堆疊佇列",
      "title": "Rockabye Tobby",
      "officialOrder": 54,
      "url": "https://onlinejudge.org/external/131/13190.html",
      "sample": {
        "input": "1\n2 5\nAcetaminophen 20\nLoratadine 30\n",
        "output": "20 Acetaminophen\n30 Loratadine\n40 Acetaminophen\n60 Acetaminophen\n60 Loratadine\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 48,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "計算把 N 分成 K 個非負整數的有序方法數。允許零，順序不同算不同方法，答案對 1000000 取餘數。",
      "input": "每行 N K，兩者從 1 到 100，0 0 結束。 題目敘述雖提到小於 N，範例實際允許某一項等於 N。",
      "output": "每組輸出方法數 mod 1000000，不需要補前導零。",
      "idea": "使用一般二維陣列，dp[k][n]=dp[k-1][n]+dp[k][n-1]。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int dp[101][101]={}; // dp[k][n] 代表 k 個非負整數和為 n 的方法數\n    for(int k=0;k<=100;k++) dp[k][0]=1; // 和為零只能全部填零\n    for(int k=1;k<=100;k++) { // 逐步增加可使用的數量\n        for(int n=1;n<=100;n++) dp[k][n]=(dp[k-1][n]+dp[k][n-1])%1000000; // 最後一項為零，或至少為一\n    } // 結束這一層處理\n    int n,k; // 要查詢的總和與項數\n    while(cin >> n >> k && (n!=0 || k!=0)) cout << dp[k][n] << \"\\n\"; // 查表即可回答\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10943,
      "cpeCode": "CPE56112",
      "category": "排列組合",
      "title": "How do you add?",
      "officialOrder": 42,
      "url": "https://onlinejudge.org/external/109/10943.html",
      "sample": {
        "input": "20 2\n20 2\n0 0\n",
        "output": "21\n21\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 49,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "以七段顯示器的格式，將輸入數字印成大小為 s 的 ASCII 圖形。數字間固定一格空白，每組之後空一行。",
      "input": "每組讀尺寸 s 和十進位數字字串；0 0 結束。 數字須以字串讀取，才能逐字顯示。",
      "output": "每一個數字寬 s+2、高 2s+3。 橫線用 -，直線用  ，未亮的部分用空白；同列數字間一格空白。 整個圖形輸出完後加一個空白行。",
      "idea": "用 10×7 的一般陣列記錄每個數字哪些線段會亮，再按列畫出。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int seg[10][7]={{1,1,1,0,1,1,1},{0,0,1,0,0,1,0},{1,0,1,1,1,0,1},{1,0,1,1,0,1,1},{0,1,1,1,0,1,0},{1,1,0,1,0,1,1},{1,1,0,1,1,1,1},{1,0,1,0,0,1,0},{1,1,1,1,1,1,1},{1,1,1,1,0,1,1}}; // 上、左上、右上、中、左下、右下、下\n    int s; string number; // 線段尺寸與數字字串\n    while(cin >> s >> number && s!=0) { // 0 0 結束\n        for(int row=0;row<2*s+3;row++) { // 一共 2s+3 列\n            for(int i=0;i<(int)number.size();i++) { // 逐一畫同一列的各數字\n                if(i>0) cout << \" \"; // 數字之間一格空白\n                int d=number[i]-'0'; // 取得目前數字\n                if(row==0 || row==s+1 || row==2*s+2) { // 三條水平線的位置\n                    int part=0; if(row==s+1) part=3; if(row==2*s+2) part=6; // 選上、中、下線段\n                    cout << \" \"; // 水平線左側留空\n                    for(int j=0;j<s;j++) { if(seg[d][part]) cout << '-'; else cout << ' '; } // 畫長度 s 的橫線\n                    cout << \" \"; // 水平線右側留空\n                } else { // 其餘列只可能有左右直線\n                    int left=1,right=2; if(row>s+1) { left=4; right=5; } // 選上半部或下半部\n                    if(seg[d][left]) cout << '|'; else cout << ' '; // 左直線\n                    cout << string(s,' '); // 左右之間有 s 格空白\n                    if(seg[d][right]) cout << '|'; else cout << ' '; // 右直線\n                } // 結束這一層處理\n            } // 結束這一層處理\n            cout << \"\\n\"; // 這一列畫完換行\n        } // 結束這一層處理\n        cout << \"\\n\"; // 整組圖形後空一行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 706,
      "cpeCode": "CPE56073",
      "category": "二維寫真",
      "title": "LC-Display",
      "officialOrder": 27,
      "url": "https://onlinejudge.org/external/7/706.html",
      "sample": {
        "input": "2 12345\n3 67890\n0 0\n",
        "output": "      --   --        --\n   |    |    | |  | |\n   |    |    | |  | |\n      --   --   --   --\n   | |       |    |    |\n   | |       |    |    |\n      --   --        --\n\n ---   ---   ---   ---   ---\n|         | |   | |   | |   |\n|         | |   | |   | |   |\n|         | |   | |   | |   |\n ---         ---   ---\n|   |     | |   |     | |   |\n|   |     | |   |     | |   |\n|   |     | |   |     | |   |\n ---         ---   ---   ---\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 50,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "把 R、F、C 組成的股價變化印成文字圖。R 用 /、F 用反斜線、C 用 _，並畫座標軸，不能有多餘空白列或行尾空白。",
      "input": "第一行 T 是組數，每組一個只含 R、F、C 的字串，長度不超過 50。",
      "output": "先印 Case #k:。 接著由上到下畫圖，縱軸是  ，圖前留一格空白；橫軸是 + 加上字串長度加二個 -。 每組最後空一行，所有列尾端多餘空白都必須刪掉。",
      "idea": "用一般二維字元陣列畫線，記住真正使用到的最高與最低列。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int t; cin >> t; // 案例數\n    for(int k=1;k<=t;k++) { // 依序畫圖\n        string s; cin >> s; char graph[110][55]; // 二維字元陣列，留足上下移動空間\n        for(int r=0;r<110;r++) fill(graph[r],graph[r]+55,' '); // 先清成空白\n        int height=55,low=110,high=0; // 從中間高度開始，避免出現負索引\n        for(int c=0;c<(int)s.size();c++) { // 一個字元對應一欄\n            if(s[c]=='F') height--; // 下降的反斜線位在較低那一列\n            char mark='_'; if(s[c]=='R') mark='/'; if(s[c]=='F') mark='\\\\'; // 決定圖形字元\n            graph[height][c]=mark; low=min(low,height); high=max(high,height); // 畫線並更新實際高度範圍\n            if(s[c]=='R') height++; // 上升線畫完後，高度才加一\n        } // 結束這一層處理\n        cout << \"Case #\" << k << \":\\n\"; // 每個圖的案例標題\n        for(int r=high;r>=low;r--) { // 較高的列先印\n            string line=\"| \"; // 縱軸和圖之間留一格\n            for(int c=0;c<(int)s.size();c++) line+=graph[r][c]; // 加上本列的完整內容\n            while(line.back()==' ') line.pop_back(); // 刪除行尾多餘空白\n            cout << line << \"\\n\"; // 印本列\n        } // 結束這一層處理\n        cout << \"+\" << string(s.size()+2,'-') << \"\\n\\n\"; // 橫軸和每組後的空白行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10800,
      "cpeCode": "CPE56074",
      "category": "二維寫真",
      "title": "Not That Kind of Graph",
      "officialOrder": 28,
      "url": "https://onlinejudge.org/external/108/10800.html",
      "sample": {
        "input": "1\nRCRFCRFFCCRRC\n",
        "output": "Case #1:\n|             _\n|  _/\\_/\\    /\n| /      \\__/\n+---------------\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 51,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "將小於 1 的分數展開成小數；有限小數印到結束，循環小數只印到下一次循環開始前，並指出循環長度。",
      "input": "每組兩個正整數分子 a、分母 b，a<b<1000。 0 0 結束。",
      "output": "小數從小數點開始，不印前面的 0。 每行最多 50 個字元，小數點也算一個。 接著印 This expansion terminates. 或 The last n digits repeat forever.，每組最後空一行。",
      "idea": "做直式除法，用陣列記住每個餘數第一次出現的位置。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int a,b; // 分子與分母\n    while(cin >> a >> b && (a!=0 || b!=0)) { // 0 0 結束\n        int seen[1000]; fill(seen,seen+1000,-1); // -1 表示這個餘數尚未出現\n        string digits=\"\"; int remainder=a; // 從原始分子開始做除法\n        while(remainder!=0 && seen[remainder]==-1) { // 餘數零會結束，重複則開始循環\n            seen[remainder]=digits.size(); // 保存產生下一位小數之前的位置\n            remainder*=10; // 小數除法每次把餘數乘十\n            digits+=char('0'+remainder/b); // 商就是新的一位小數\n            remainder%=b; // 保存下一輪使用的餘數\n        } // 結束這一層處理\n        string answer=\".\"+digits; // 小數點算在輸出字元數裡\n        for(int i=0;i<(int)answer.size();i++) { // 依序輸出展開的小數\n            cout << answer[i]; // 印一個字元\n            if((i+1)%50==0) cout << \"\\n\"; // 每五十字元換行\n        } // 結束這一層處理\n        if(answer.size()%50!=0) cout << \"\\n\"; // 最後一行不足五十字元仍需換行\n        if(remainder==0) cout << \"This expansion terminates.\\n\\n\"; // 有限小數\n        else cout << \"The last \" << digits.size()-seen[remainder] << \" digits repeat forever.\\n\\n\"; // 重複餘數之間的距離就是週期\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 275,
      "cpeCode": "CPE56044",
      "category": "算子運算",
      "title": "Expanding Fractions",
      "officialOrder": 16,
      "url": "https://onlinejudge.org/external/2/275.html",
      "sample": {
        "input": "3 7\n345 800\n112 990\n53 122\n0 0\n",
        "output": ".428571\nThe last 6 digits repeat forever.\n\n.43125\nThis expansion terminates.\n\n.113\nThe last 2 digits repeat forever.\n\n.4344262295081967213114754098360655737704918032786\n885245901639\nThe last 60 digits repeat forever.\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 52,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "根據競賽提交紀錄排出排行榜。解題多者優先，解題數相同時總罰時少者優先，再相同時隊伍編號小者優先。",
      "input": "第一行 T 是案例數，之後以空白行分隔案例。 每筆紀錄為隊伍、題號、時間、結果字母。 C 是答對、I 是錯誤；其他結果不加罰時，但表示隊伍有參賽。",
      "output": "每個出現過的隊伍輸出「隊伍編號 解題數 總罰時」。 一題只計第一次 C；其之前每次 I 加 20 分鐘，沒解出的題不計入總罰時。 案例之間空一行。",
      "idea": "用一般二維陣列保存每隊每題的錯誤次數和是否解出，再排序一般結構陣列。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nstruct Team { int id,solved,penalty; }; // 每隊只需要保存三個數值\nbool better(Team a,Team b) { // 排行榜比較規則\n    if(a.solved!=b.solved) return a.solved>b.solved; // 解題多的排前面\n    if(a.penalty!=b.penalty) return a.penalty<b.penalty; // 罰時少的排前面\n    return a.id<b.id; // 最後以編號小者優先\n} // 結束這一層處理\nint main() { // 程式從這裡開始\n    int t; cin >> t; string line; getline(cin,line); getline(cin,line); // 讀掉組數換行和第一個空白行\n    for(int test=0;test<t;test++) { // 逐場競賽處理\n        int wrong[101][10]={},solved[101]={},penalty[101]={}; // 錯誤次數、解題數、罰時\n        bool accepted[101][10]={},active[101]={}; // 各題是否已解出，以及隊伍有沒有參賽\n        while(getline(cin,line) && !line.empty()) { // 空行代表本場結束\n            stringstream ss(line); int id,p,time; char result; ss >> id >> p >> time >> result; // 拆開提交紀錄\n            active[id]=true; // 所有結果字母都表示該隊參賽\n            if(accepted[id][p]) continue; // 已解出的題不再改變成績\n            if(result=='I') wrong[id][p]++; // 錯誤先累積，解出時才真正加罰時\n            if(result=='C') { accepted[id][p]=true; solved[id]++; penalty[id]+=time+20*wrong[id][p]; } // 第一次答對才計分\n        } // 結束這一層處理\n        Team team[101]; int count=0; // 一般結構陣列保存要輸出的隊伍\n        for(int id=1;id<=100;id++) if(active[id]) team[count++]={id,solved[id],penalty[id]}; // 未參賽者不列入\n        sort(team,team+count,better); // 按解題數、罰時、編號排序\n        if(test>0) cout << \"\\n\"; // 兩場排行榜之間空一行\n        for(int i=0;i<count;i++) cout << team[i].id << \" \" << team[i].solved << \" \" << team[i].penalty << \"\\n\"; // 每隊一行\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10258,
      "cpeCode": "CPE56084",
      "category": "規則模擬",
      "title": "Contest Scoreboard",
      "officialOrder": 32,
      "url": "https://onlinejudge.org/external/102/10258.html",
      "sample": {
        "input": "1\n\n1 2 10 I\n3 1 11 C\n1 2 19 R\n1 2 21 C\n1 1 25 C\n",
        "output": "1 2 66\n3 1 11\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 53,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "判斷每個點嚴格位在哪些矩形、圓或三角形內部。邊界上的點不算內部，一個點可能同時位在多個圖形中。",
      "input": "先逐行讀圖形：r 後接左上與右下四個座標；c 後接圓心與半徑；t 後接三個頂點六個座標。 * 結束圖形，接著讀測試點，9999.9 9999.9 結束且不輸出。",
      "output": "對每個包含該點的圖形，依輸入順序印 Point i is contained in figure j。 完全沒有時印 Point i is not contained in any figure。 點與圖形都從 1 編號，句尾不加句點。",
      "idea": "矩形比較四邊、圓比較平方距離、三角形以三條邊的叉積是否同號判斷。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\ndouble cross(double ax,double ay,double bx,double by,double x,double y) { // 計算邊 AB 與測試點方向的叉積\n    return (bx-ax)*(y-ay)-(by-ay)*(x-ax); // 正負代表位於邊的不同側，零代表共線\n} // 結束這一層處理\nint main() { // 程式從這裡開始\n    char type[15],c; double a[15][6]; int n=0; // 一般陣列保存圖形種類及參數\n    while(cin >> c && c!='*') { // * 之前都是圖形\n        type[n]=c; int count=6; if(c=='r') count=4; if(c=='c') count=3; // 各種圖形所需參數數量\n        for(int j=0;j<count;j++) cin >> a[n][j]; // 依原順序保存座標與半徑\n        n++; // 圖形數量增加\n    } // 結束這一層處理\n    double x,y,eps=1e-9; int point=0; // eps 用來處理浮點誤差\n    while(cin >> x >> y && !(x==9999.9 && y==9999.9)) { // 特殊點只代表結束\n        point++; bool found=false; // 測試點從一編號\n        for(int i=0;i<n;i++) { // 檢查所有圖形，不能找到一個就停止\n            bool inside=false; // 起初視為不在內部\n            if(type[i]=='r') inside=x>a[i][0]+eps && x<a[i][2]-eps && y<a[i][1]-eps && y>a[i][3]+eps; // 嚴格在四邊之間\n            if(type[i]=='c') inside=(x-a[i][0])*(x-a[i][0])+(y-a[i][1])*(y-a[i][1])<a[i][2]*a[i][2]-eps; // 不取平方根也能比較\n            if(type[i]=='t') { // 三角形要在三條邊的同一側\n                double s1=cross(a[i][0],a[i][1],a[i][2],a[i][3],x,y); // 第一條邊的方向\n                double s2=cross(a[i][2],a[i][3],a[i][4],a[i][5],x,y); // 第二條邊的方向\n                double s3=cross(a[i][4],a[i][5],a[i][0],a[i][1],x,y); // 第三條邊的方向\n                inside=(s1>eps && s2>eps && s3>eps) || (s1< -eps && s2< -eps && s3< -eps); // 全正或全負，且不在邊上\n            } // 結束這一層處理\n            if(inside) { cout << \"Point \" << point << \" is contained in figure \" << i+1 << \"\\n\"; found=true; } // 依圖形編號輸出\n        } // 結束這一層處理\n        if(!found) cout << \"Point \" << point << \" is not contained in any figure\\n\"; // 沒有任何包含關係\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 478,
      "cpeCode": "CPE56091",
      "category": "正暴窮舉",
      "title": "Points in Figures: Rectangles, Circles, and Triangles",
      "officialOrder": 33,
      "url": "https://onlinejudge.org/external/4/478.html",
      "sample": {
        "input": "r 8.5 17.0 25.5 -8.5\nc 20.2 7.3 5.8\nt -1.0 -1.0 10.1 2.2 .4 1.4\nr 0.0 10.3 5.5 0.0\nc -5.0 -5.0 3.7\nt 20.3 9.8 10.0 -3.2 17.5 -7.7\nr 2.5 12.5 12.5 2.5\nc 5.0 15.0 7.2\n\n\n\nt -10.0 -10.0 10.0 25.0 30.0 -10.0\n*\n2.0 2.0\n4.7 5.3\n6.9 11.2\n20.0 20.0\n17.6 3.2\n-5.2 -7.8\n9999.9 9999.9\n",
        "output": "Point 1 is contained in figure 4\nPoint 1 is contained in figure 9\nPoint 2 is contained in figure 4\nPoint 2 is contained in figure 7\nPoint 2 is contained in figure 9\nPoint 3 is contained in figure 7\nPoint 3 is contained in figure 8\nPoint 3 is contained in figure 9\nPoint 4 is not contained in any figure\nPoint 5 is contained in figure 1\nPoint 5 is contained in figure 2\nPoint 5 is contained in figure 6\nPoint 5 is contained in figure 9\nPoint 6 is contained in figure 5\nPoint 6 is contained in figure 9\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 54,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "判斷 0 到 n-1 的排列中，是否找不到任何依索引順序出現的三項等差子序列。三項不必相鄰。",
      "input": "每組格式為 n: 後接 n 個互異整數，3≤n≤10000。 n=0 結束；冒號要額外用字元讀掉。",
      "output": "沒有等差三項印 yes，有等差三項印 no，全部小寫。",
      "idea": "用位置陣列記錄每個值在哪裡，選前兩項後直接算第三項。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int n; char colon; // n 後面緊接冒號\n    while(cin >> n && n!=0) { // 零結束\n        cin >> colon; int a[10005],position[10005]; // 讀掉冒號，建立值與位置陣列\n        for(int i=0;i<n;i++) { cin >> a[i]; position[a[i]]=i; } // 每個值只出現一次\n        bool ok=true; // 起初假設不存在等差三項\n        for(int i=0;i<n && ok;i++) { // 選第一項的索引\n            for(int j=i+1;j<n;j++) { // 選第二項，必須在第一項之後\n                int third=2*a[j]-a[i]; // 等差條件：第三項=第二項的兩倍減第一項\n                if(third>=0 && third<n && position[third]>j) { ok=false; break; } // 第三項真的出現在後面\n            } // 結束這一層處理\n        } // 結束這一層處理\n        if(ok) cout << \"yes\\n\"; else cout << \"no\\n\"; // 注意 yes 表示完全找不到等差三項\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 10730,
      "cpeCode": "CPE56134",
      "category": "集合映對",
      "title": "Antiarithmetic",
      "officialOrder": 52,
      "url": "https://onlinejudge.org/external/107/10730.html",
      "sample": {
        "input": "3: 0 2 1\n5: 2 0 1 3 4\n6: 2 4 3 5 0 1\n0\n",
        "output": "yes\nno\nyes\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 55,
      "practiceLevel": "挑戰"
    },
    {
      "zh": "國王從 A 到 B，每步可往八個相鄰格移動。不能踩敵方馬的位置，也不能踩被馬攻擊的位置；A、B 即使被攻擊仍允許站立。求最短步數。",
      "input": "第一行 T 是案例數。 每組先讀列數 M、欄數 N，再讀 M 行棋盤，最多 100×100。 Z 是敵方馬、. 是空格，且恰好各有一個 A 和 B。",
      "output": "能到達印 Minimal possible length of a trip is L。 不能到達印 King Peter, you can't go now!。 前一句結尾不加句點，後一句要有驚嘆號。",
      "idea": "先標記所有危險格，再用一般陣列佇列做 BFS，第一次到達 B 的距離就是最短。",
      "code": "#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\nint main() { // 程式從這裡開始\n    int horseR[8]={-2,-2,-1,-1,1,1,2,2},horseC[8]={-1,1,-2,2,-2,2,-1,1}; // 馬的八種跳法\n    int t; cin >> t; // 案例數\n    while(t--) { // 每次處理一個森林棋盤\n        int m,n; cin >> m >> n; char grid[105][105]; // 一般二維字元陣列\n        bool bad[105][105]={}; int distance[105][105]; // 危險標記與最短距離\n        int ar=0,ac=0,br=0,bc=0; // 起點與終點座標\n        for(int r=0;r<m;r++) { // 讀入全部棋盤\n            cin >> grid[r]; fill(distance[r],distance[r]+n,-1); // -1 表示尚未走到\n            for(int c=0;c<n;c++) { // 尋找起終點\n                if(grid[r][c]=='A') { ar=r; ac=c; } // 起點\n                if(grid[r][c]=='B') { br=r; bc=c; } // 終點\n            } // 結束這一層處理\n        } // 結束這一層處理\n        for(int r=0;r<m;r++) for(int c=0;c<n;c++) if(grid[r][c]=='Z') { // 每匹馬都要標記\n            bad[r][c]=true; // 馬所在格不可站立\n            for(int k=0;k<8;k++) { // 標記馬能跳到的八個位置\n                int nr=r+horseR[k],nc=c+horseC[k]; // 被攻擊格\n                if(nr>=0 && nr<m && nc>=0 && nc<n) bad[nr][nc]=true; // 只記錄棋盤內的位置\n            } // 結束這一層處理\n        } // 結束這一層處理\n        bad[ar][ac]=false; bad[br][bc]=false; // 題目特別允許 A 和 B 位在攻擊範圍內\n        int qr[10005],qc[10005],head=0,tail=0; // 一般陣列實作 BFS 佇列\n        qr[tail]=ar; qc[tail++]=ac; distance[ar][ac]=0; // 起點距離為零並先加入佇列\n        while(head<tail && distance[br][bc]==-1) { // 還有位置可處理且尚未找到終點\n            int r=qr[head],c=qc[head]; head++; // 取出目前最早發現的位置\n            for(int dr=-1;dr<=1;dr++) for(int dc=-1;dc<=1;dc++) { // 國王可往八個相鄰方向\n                if(dr==0 && dc==0) continue; // 原地不算一步\n                int nr=r+dr,nc=c+dc; // 準備走到的格子\n                if(nr<0 || nr>=m || nc<0 || nc>=n || bad[nr][nc] || distance[nr][nc]!=-1) continue; // 出界、危險或已走過都略過\n                distance[nr][nc]=distance[r][c]+1; // BFS 第一次找到的位置就是最短距離\n                qr[tail]=nr; qc[tail++]=nc; // 加入佇列等之後處理\n            } // 結束這一層處理\n        } // 結束這一層處理\n        if(distance[br][bc]==-1) cout << \"King Peter, you can't go now!\\n\"; // 沒有安全路徑\n        else cout << \"Minimal possible length of a trip is \" << distance[br][bc] << \"\\n\"; // 印最短步數\n    } // 結束這一層處理\n    return 0; // 正常結束程式\n} // main 結束\n",
      "id": 11352,
      "cpeCode": "CPE56144",
      "category": "堆疊佇列",
      "title": "Crazy King",
      "officialOrder": 56,
      "url": "https://onlinejudge.org/external/113/11352.html",
      "sample": {
        "input": "4\n5 5\n\n\n\n.Z..B\n..Z..\nZ...Z\n.Z...\nA....\n3 2\nZB\n.Z\nAZ\n6 5\n....B\n.....\n.....\n..Z..\n.....\nA..Z.\n3 3\nZZ.\n...\nAB.\n",
        "output": "King Peter, you can't go now!\nMinimal possible length of a trip is 2\nKing Peter, you can't go now!\nMinimal possible length of a trip is 1\n",
        "source": "UVA 原題範例"
      },
      "practiceRank": 56,
      "practiceLevel": "挑戰"
    }
  ],
  "legacyProblems": [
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
