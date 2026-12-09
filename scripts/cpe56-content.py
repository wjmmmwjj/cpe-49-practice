"""Beginner C++ solutions and detailed Traditional Chinese notes for CPE56."""
ITEMS = {}


def add(pid, goal, inp, out, idea, body, steps, example, extra=""):
    code = '#include <bits/stdc++.h> // 載入輸入、輸出、字串與排序等功能\nusing namespace std; // 直接使用 cin、cout 等標準名稱\n'
    if extra:
        code += extra.strip() + '\n'
    code += 'int main() { // 程式從這裡開始\n' + body.strip('\n') + '\n    return 0; // 正常結束程式\n} // main 結束\n'
    lines = []
    for line in code.splitlines():
        if line.strip() and '//' not in line:
            line += ' // 結束這一層處理' if line.strip().startswith('}') else ' // 依上方題意處理此步驟'
        lines.append(line)
    ITEMS[pid] = dict(zh=goal, input=inp.replace('|',' '), output=out.replace('|',' '), idea=idea, code='\n'.join(lines)+'\n',
        lesson=dict(goal=goal,input=inp.split('|'),output=out.split('|'),steps=steps.split('|'),walkthrough=example))


DATE_HELPER = r'''
int monthDays(int y, int m) { // 回傳指定年份與月份的天數
    int days[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31}; // 一般年份的各月天數
    if(m == 2 && (y%400 == 0 || (y%4 == 0 && y%100 != 0))) return 29; // 閏年二月有 29 天
    return days[m]; // 其他月份照表回傳
}
void nextDay(int &y, int &m, int &d) { // 參照參數會直接更新呼叫者的年月日
    d++; // 先往後走一天
    if(d > monthDays(y,m)) { // 超過本月天數時換月
        d = 1; m++; // 下個月從 1 日開始
        if(m == 13) { m = 1; y++; } // 十二月結束後換到下一年
    }
}
'''

add(11356,'給一個合法日期和天數 K，求往後 K 天的日期。要處理月份天數、閏年及跨年。',
'第一個整數 T 是測試組數，每組兩筆資料。|先讀 yyyy-month-dd；月份是完整英文名稱，再讀 K，0<K<10000。|日期本身合法，年份從 1900 到 3000。',
'每組一行 Case k: yyyy-month-dd。|日期補成兩位數；月份保留英文全名，案例從 1 開始。',
'每次加一天，超過月底就換月；二月用閏年規則判斷。',r'''
    string month[13] = {"","January","February","March","April","May","June","July","August","September","October","November","December"}; // 月份名稱表
    int t; cin >> t; // 讀測試組數
    for(int k=1; k<=t; k++) { // 逐組處理並保存案例編號
        string s, name; int y,m=1,d,n; // 保存原字串、月份和數字日期
        cin >> s >> n; // 讀日期與要增加的天數
        for(int i=0; i<(int)s.size(); i++) if(s[i]=='-') s[i]=' '; // 連字號換空白方便分開讀
        stringstream ss(s); ss >> y >> name >> d; // 取出年、英文月份及日
        while(month[m]!=name) m++; // 找出月份編號
        for(int i=0; i<n; i++) nextDay(y,m,d); // 確實往後走 n 天
        cout << "Case " << k << ": " << y << "-" << month[m] << "-" << setfill('0') << setw(2) << d << "\n"; // 依題目格式輸出
    }
''','把日期字串的 - 換成空白，分別讀取年、月份名稱、日。|找出月份名稱對應的 1 到 12。|重複 K 次加一天，遇到月底換月，遇到年底換年。|以案例編號及原本的日期格式輸出。',
'1984-December-30 往後一天是 12 月 31 日，再一天是 1985-January-01，因此範例第一組要印 Case 1: 1985-January-01。',DATE_HELPER)

add(1586,'計算化學式的分子量。化學式只含 C、H、O、N；元素後的數字表示數量，沒有數字就算一個。',
'第一個整數 T 表示化學式筆數。|接著每組讀一個不含空白的化學式；數量可能有多位數。',
'每個化學式輸出一行分子量，固定小數點後三位。|使用題目指定原子量 C=12.01、H=1.008、O=16.00、N=14.01。',
'遇到元素先記住重量，再把後面的數字整段讀完。',r'''
    int t; cin >> t; // 讀化學式數量
    while(t--) { // 每次處理一個化學式
        string s; cin >> s; double total=0; // s 是化學式，total 是總重量
        for(int i=0; i<(int)s.size();) { // i 會一次移過一種元素及它的數量
            char c=s[i++]; double weight=0; // 先拿出元素字母
            if(c=='C') weight=12.01; // 碳的原子量
            if(c=='H') weight=1.008; // 氫的原子量
            if(c=='O') weight=16.00; // 氧的原子量
            if(c=='N') weight=14.01; // 氮的原子量
            int count=0; bool hasNumber=false; // 保存數量並記錄是否真的有數字
            while(i<(int)s.size() && isdigit(s[i])) { // 把連續的數字全部讀完
                count=count*10+s[i]-'0'; i++; hasNumber=true; // 十進位數值的累積方式
            }
            if(!hasNumber) count=1; // 沒有寫數量就是一個
            total+=weight*count; // 將本元素的總重量加進答案
        }
        cout << fixed << setprecision(3) << total << "\n"; // 一律印三位小數
    }
''','從左到右拿一個元素字母，決定它的原子量。|連續數字都屬於前面那個元素，用 count=count*10+digit 累積。|沒有數字時把數量設成 1。|加總原子量乘數量，最後固定印三位小數。',
'C6H5OH 有 6 個 C、6 個 H 和 1 個 O，所以算 6×12.01+6×1.008+16.00=94.108；最後的 H 沒寫數字仍算一個。')

add(392,'將八次到零次的九個整數係數，排成一般數學多項式。省略零項，正負號、空白、係數 1 和次方都必須照規則。',
'每組輸入九個係數，依序是 x^8 到常數項。|沒有組數或結束標記，讀到 EOF 為止。',
'每組輸出一行多項式。|第一個負項直接以 - 開頭，後面使用空白加 + 或 - 再加空白。|非常數項的係數 1 省略；x^1 寫 x，全零輸出 0。',
'從最高次往下掃，用 first 記錄是不是第一個非零項。',r'''
    int a[9]; // 九格係數，由八次方排到常數
    while(cin >> a[0]) { // 只要還能讀第一個係數就有下一組
        for(int i=1;i<9;i++) cin >> a[i]; // 把剩下八個係數讀完
        bool first=true; // 還沒輸出任何非零項
        for(int i=0;i<9;i++) { // 依次方從高到低處理
            int c=a[i], power=8-i; // c 是係數，power 是目前次方
            if(c==0) continue; // 零項完全略過
            if(first) { if(c<0) cout << "-"; } // 第一項沒有前導空白或加號
            else { if(c<0) cout << " - "; else cout << " + "; } // 後面的項要用空白分開符號
            int value=abs(c); // 接下來只輸出係數的絕對值
            if(power==0 || value!=1) cout << value; // 常數一定印係數，其他項的 1 省略
            if(power>0) cout << "x"; // 非常數項需要 x
            if(power>1) cout << "^" << power; // 一次方不寫 ^1
            first=false; // 後續項都不是第一項
        }
        if(first) cout << "0"; // 完全沒有非零項就代表零多項式
        cout << "\n"; // 每組結束換行
    }
''','用陣列保存九個係數，索引 i 的次方是 8-i。|跳過零係數，利用 first 處理第一項的符號。|先印正負分隔，再處理係數是否應省略。|印 x 與必要的次方；整組都沒有項時印 0。',
'若只有 x^2 的係數是 -1、常數是 3，要印 -x^2 + 3；不能印 -1x^2，也不能在最前面印空白。')

add(12289,'辨識拼錯最多一個字母的 one、two、three，輸出它代表的 1、2、3。',
'第一行 T 是單字數，接著 T 個小寫字串。|每個字都來自 one、two 或 three，長度不變且最多拼錯一個字母。',
'每個單字輸出一行整數 1、2 或 3，不加其他文字。',
'長度五一定是 three；長度三就檢查有多少位置符合 one。',r'''
    int t; cin >> t; // 讀需要辨識的單字數
    while(t--) { // 逐字處理
        string s; cin >> s; // 讀一個小寫單字
        if(s.size()==5) cout << "3\n"; // three 的長度是五，其他兩個是三
        else { // 長度三只可能是 one 或 two
            int same=0; string one="one"; // same 記錄與 one 相同的位置數
            for(int i=0;i<3;i++) if(s[i]==one[i]) same++; // 逐位置比較
            if(same>=2) cout << "1\n"; // 至少兩個位置正確就是 one
            else cout << "2\n"; // 其他合法情況就是 two
        }
    }
''','先看長度，五個字母直接判成 3。|三個字母就與 one 在相同位置比較。|相同至少兩個是 1，否則是 2。',
'owe 和 one 的第 1、3 個位置相同，只有一個錯字，所以輸出 1；長度五的字直接輸出 3。')

add(11541,'將字母加重複次數的壓縮字串還原，例如 A3B2 要變成 AAABB。次數可以是多位數。',
'第一行 T 是測試組數，每組讀一個字串。|每一段都是大寫字母加上十進位次數。',
'每組印 Case k: 後接解壓後的完整字串，再換行。|冒號後要留一個空白。',
'依序讀一個字母，再把它後面的數字全部組成整數。',r'''
    int t; cin >> t; // 測試組數
    for(int k=1;k<=t;k++) { // 案例從 1 編號
        string s; cin >> s; // 壓縮字串沒有空白
        cout << "Case " << k << ": "; // 先印案例前綴
        for(int i=0;i<(int)s.size();) { // 每輪處理一個字母及其次數
            char c=s[i++]; int n=0; // 記下字母，次數從零開始
            while(i<(int)s.size() && isdigit(s[i])) { // 同一個字母的次數可能不只一位
                n=n*10+s[i]-'0'; i++; // 將下一位加進十進位數量
            }
            for(int j=0;j<n;j++) cout << c; // 重複輸出字母 n 次
        }
        cout << "\n"; // 每一個案例只佔一行
    }
''','讀字母後，使用 while 讀完連續數字。|把數字累積成次數 n。|用簡單 for 印 n 次字母。|所有段落都解開後才換行。',
'A12B1 要印十二個 A 再接一個 B；不能把 12 拆成 1 次和 2 次。')

add(11576,'依輸入順序拼接固定長度的字，盡量讓前一段結尾和下一字開頭重疊，求最短看板長度。不能調換單字順序。',
'第一行 T 是案例數。|每組先讀單字長度 k 與單字數 n，再依順序讀 n 個長度 k 的字。',
'每組只輸出一行最短總長度，不需要印出看板本身。',
'對相鄰單字，從最大的可能重疊長度往下試。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 逐案例計算
        int k,n; cin >> k >> n; // k 是每個字長度，n 是字數
        string previous,current; cin >> previous; // 第一個字完整放入看板
        int total=k; // 初始長度就是第一個字長度
        for(int i=1;i<n;i++) { // 處理剩下的單字
            cin >> current; int overlap=k; // 先嘗試完全重疊
            while(overlap>0 && previous.substr(k-overlap)!=current.substr(0,overlap)) overlap--; // 比較尾端與開頭
            total+=k-overlap; // 沒有重疊的部分才會增加長度
            previous=current; // 看板尾端的 k 個字元就是最新單字
        }
        cout << total << "\n"; // 輸出最短總長度
    }
''','第一個單字先完整計入長度 k。|把前字尾端與新字開頭的重疊長度，從 k 逐一減少到符合。|只加上 k-overlap 個新字元。|更新前一字，繼續下一個字。',
'ABCD 接 CDEF 時，CD 可以共用，總長度由 4 增加 2，得到 ABCDEF，長度是 6。')

add(10921,'把電話號碼中的大寫英文字母改成傳統電話按鍵的數字，其他字元保持原樣。',
'沒有測試組數，使用 getline 一直讀到 EOF。|每行可能含英文字母、數字和連字號；整行原本的格式都要保留。',
'每行輸入對應一行轉換後的電話號碼。|ABC→2、DEF→3、GHI→4、JKL→5、MNO→6、PQRS→7、TUV→8、WXYZ→9。',
'建立 26 個字母對應的數字表，逐字查表。',r'''
    string table="22233344455566677778889999"; // A 到 Z 依序對應的電話按鍵
    string s; // 保存一整行電話號碼
    while(getline(cin,s)) { // 讀到檔案結尾
        for(int i=0;i<(int)s.size();i++) { // 逐字檢查
            if(s[i]>='A' && s[i]<='Z') cout << table[s[i]-'A']; // 大寫英文字母查表轉成數字
            else cout << s[i]; // 原本數字和符號直接印出
        }
        cout << "\n"; // 保留每一行的換行
    }
''','建立從 A 到 Z 的 26 格對應表。|逐字檢查是否介於 A 到 Z。|字母以字母減 A 得到索引，其他字元不更動。',
'1-800-FLOWERS 中 FLOWERS 會變成 3569377，1、800 和連字號全部保留。')

add(11650,'給鏡子裡看到的十二小時制時間，找出真實時間。輸出仍使用 01 到 12 的時鐘格式。',
'第一行 T 是組數，接著每組一個 HH:MM。|小時使用十二小時制，分鐘是 00 到 59。',
'每組輸出一行 HH:MM。|小時和分鐘都補成兩位數；零點位置要寫 12，不是 00。',
'把時間換成從 12:00 開始的分鐘數，再用 720 減去它。',r'''
    int t; cin >> t; // 讀組數
    while(t--) { // 每次換算一個鏡像時間
        int h,m; char colon; cin >> h >> colon >> m; // 分別讀小時、冒號與分鐘
        int value=(720-(h%12*60+m))%720; // 十二小時共有 720 分鐘
        h=value/60; m=value%60; // 再拆回小時與分鐘
        if(h==0) h=12; // 十二小時制的零要顯示為 12
        cout << setfill('0') << setw(2) << h << ":" << setw(2) << m << "\n"; // 兩位數時間
    }
''','先用 h%12 把 12 點當成起點。|以 h*60+m 換成分鐘。|鏡像時間是 720 減去原時間，再模 720。|拆回小時分鐘，小時零改成 12。',
'鏡子顯示 03:00 時，距離 12:00 是 180 分鐘；720-180=540 分鐘，所以真實時間是 09:00。')

add(11947,'從輸入日期往後算 40 週，也就是 280 天，再依題目給定的星座日期表輸出星座。必須處理閏年。',
'第一行 N 是案例數。|每個案例是一串八位數 MMDDYYYY，前兩位月、再兩位日、最後四位年。',
'每組輸出：案例編號 MM/DD/YYYY 小寫英文星座。|月日補兩位，年份補四位；日期後空一格再印星座。',
'重複加一天共 280 次，再用每月星座的起始日判斷。',r'''
    int start[13]={0,21,20,21,21,22,22,23,22,24,24,23,23}; // 各月新星座開始日，依原題表格
    string sign[13]={"capricorn","aquarius","pisces","aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn"}; // 當月起始日前沿用前一個
    int t; cin >> t; // 案例數
    for(int k=1;k<=t;k++) { // 逐案例計算
        string s; cin >> s; // 日期包含前導零，所以先讀字串
        int m=stoi(s.substr(0,2)),d=stoi(s.substr(2,2)),y=stoi(s.substr(4,4)); // 依 MMDDYYYY 拆開
        for(int i=0;i<280;i++) nextDay(y,m,d); // 四十週等於 280 天
        int index=m; if(d<start[m]) index=m-1; // 還沒到當月起始日就用前一星座
        cout << k << " " << setfill('0') << setw(2) << m << "/" << setw(2) << d << "/" << setw(4) << y << " " << sign[index] << "\n"; // 固定日期格式
    }
''','依 2、2、4 個字元拆出月、日、年。|使用正確閏年規則連續加 280 天。|將所得日期的日與該月星座起始日比較。|印案例編號、補零日期及小寫星座名稱。',
'01232009 代表 2009 年 1 月 23 日，加 280 天是 10 月 30 日；10 月 24 日起為 scorpio，所以輸出 1 10/30/2009 scorpio。',DATE_HELPER)

add(11219,'根據今天日期和出生日期計算實歲。未到今年生日要少算一歲，生日在未來或超過 130 歲則印指定訊息。',
'第一行 T 表示案例數。|每組依序讀今天日期、出生日期，兩者都是 DD/MM/YYYY；空白行可直接略過。',
'每組先印 Case #k:。|出生日期晚於今天印 Invalid birth date；實歲大於 130 印 Check birth date；其餘印年齡。',
'先比較完整日期，再計算年差並檢查生日是否已過。',r'''
    int t; cin >> t; // 案例數
    for(int k=1;k<=t;k++) { // 依序編號
        int d,m,y,bd,bm,by; char slash; // 今天及生日的年月日
        cin >> d >> slash >> m >> slash >> y; // 讀今天 DD/MM/YYYY
        cin >> bd >> slash >> bm >> slash >> by; // 再讀出生日期
        cout << "Case #" << k << ": "; // 題目規定的案例前綴
        if(by*10000+bm*100+bd > y*10000+m*100+d) cout << "Invalid birth date\n"; // 出生日期在未來
        else { // 生日沒有在未來才計算實歲
            int age=y-by; // 先算年份差
            if(m<bm || (m==bm && d<bd)) age--; // 今年生日還沒到，少算一歲
            if(age>130) cout << "Check birth date\n"; // 超過允許的年齡
            else cout << age << "\n"; // 合法年齡直接輸出
        }
    }
''','讀取今天和生日，注意格式是日、月、年。|先轉成年月日順序的整數以比較先後。|年份相減後，若今年生日尚未到達，年齡減一。|依未來日期、超過 130 歲、正常年齡三種情況輸出。',
'今天 01/01/2020、出生 02/01/2000，雖然年份差 20，但今年生日明天才到，所以實歲是 19。')

add(11309,'找出目前時間之後，下一個回文時間。判斷回文時去掉冒號和最前方的零，但輸出仍固定 HH:MM。',
'第一行 T 是組數，每組讀一個二十四小時制 HH:MM。|不能把目前時間本身當答案，23:59 之後接隔天 00:00。',
'每組印下一個回文時間，固定兩位小時、冒號、兩位分鐘。',
'每次往後加一分鐘，把 h*100+m 轉成字串後與反轉字串比較。',r'''
    int t; cin >> t; // 讀組數
    while(t--) { // 處理一個起始時間
        int h,m; char colon; cin >> h >> colon >> m; // 讀小時與分鐘
        int minutes=h*60+m; // 改成一天內的分鐘索引
        while(true) { // 一直走到下一個回文時間
            minutes=(minutes+1)%1440; // 先增加一分鐘，所以不會選到原時間
            h=minutes/60; m=minutes%60; // 拆成新的小時與分鐘
            string s=to_string(h*100+m), r=s; // 整數轉字串會自動去掉前導零
            reverse(r.begin(),r.end()); // 反轉字串作比較
            if(s==r) break; // 正反相同就是回文
        }
        cout << setfill('0') << setw(2) << h << ":" << setw(2) << m << "\n"; // 輸出仍補成 HH:MM
    }
''','將時間換成 0 到 1439 的分鐘索引。|至少加一分鐘，並以模 1440 處理跨午夜。|h*100+m 轉成字串會去掉前導零，正好符合判斷規則。|字串等於反轉結果時停止，輸出補零時間。',
'00:00 不能立即當答案；下一分鐘 00:01 去掉前導零後是 1，已是回文，因此輸出 00:01。')

add(12468,'電視頻道是 0 到 99 的環，從 a 切到 b 每按一次可加一或減一，求最少按鍵次數。',
'每行兩個頻道 a、b，0 到 99。|讀到 -1 -1 結束，不輸出這組。',
'每組輸出一行最少按鍵次數。',
'比較直接距離和繞過 99、0 接點的距離。',r'''
    int a,b; // 起點與目標頻道
    while(cin >> a >> b) { // 一次讀一組直到結束
        if(a==-1 && b==-1) break; // -1 -1 是停止標記
        int distance=abs(a-b); // 不繞圈的直接距離
        cout << min(distance,100-distance) << "\n"; // 另一方向只需走剩下的距離
    }
''','先取兩個頻道的絕對差。|一圈有 100 個頻道，反方向距離是 100-distance。|輸出兩者較小值。',
'0 到 99 直接看差 99，但倒退一次就到 99，所以 min(99,1)=1。')

add(13178,'把 1 到 n 的所有整數接在一起形成大數，判斷這個大數能否被 3 整除。不需要真的建立大數。',
'第一行 T 是案例數，每組一個整數 n，1≤n≤10^9。',
'每組只印 YES 或 NO，全部使用大寫。',
'串接大數對 3 的餘數，等於 1+2+…+n 的餘數；n 除以 3 餘 1 才不整除。',r'''
    int t; cin >> t; // 讀組數
    while(t--) { // 每組只需要常數時間
        long long n; cin >> n; // n 最大十億，不建立字串
        if(n%3==1) cout << "NO\n"; // n*(n+1)/2 在這種情況不能被 3 整除
        else cout << "YES\n"; // 其他兩種餘數都能整除
    }
''','能被 3 整除的判斷，只取決於所有數字之和。|每個整數的各位數和，對 3 的餘數與它本身相同。|因此改看 1 到 n 的總和，推得 n%3==1 時答案為 NO。',
'n=2 時形成 12，可被 3 整除；n=4 時形成 1234，各位和是 10，因此輸出 NO。')

add(275,'將小於 1 的分數展開成小數；有限小數印到結束，循環小數只印到下一次循環開始前，並指出循環長度。',
'每組兩個正整數分子 a、分母 b，a<b<1000。|0 0 結束。',
'小數從小數點開始，不印前面的 0。|每行最多 50 個字元，小數點也算一個。|接著印 This expansion terminates. 或 The last n digits repeat forever.，每組最後空一行。',
'做直式除法，用陣列記住每個餘數第一次出現的位置。',r'''
    int a,b; // 分子與分母
    while(cin >> a >> b && (a!=0 || b!=0)) { // 0 0 結束
        int seen[1000]; fill(seen,seen+1000,-1); // -1 表示這個餘數尚未出現
        string digits=""; int remainder=a; // 從原始分子開始做除法
        while(remainder!=0 && seen[remainder]==-1) { // 餘數零會結束，重複則開始循環
            seen[remainder]=digits.size(); // 保存產生下一位小數之前的位置
            remainder*=10; // 小數除法每次把餘數乘十
            digits+=char('0'+remainder/b); // 商就是新的一位小數
            remainder%=b; // 保存下一輪使用的餘數
        }
        string answer="."+digits; // 小數點算在輸出字元數裡
        for(int i=0;i<(int)answer.size();i++) { // 依序輸出展開的小數
            cout << answer[i]; // 印一個字元
            if((i+1)%50==0) cout << "\n"; // 每五十字元換行
        }
        if(answer.size()%50!=0) cout << "\n"; // 最後一行不足五十字元仍需換行
        if(remainder==0) cout << "This expansion terminates.\n\n"; // 有限小數
        else cout << "The last " << digits.size()-seen[remainder] << " digits repeat forever.\n\n"; // 重複餘數之間的距離就是週期
    }
''','將餘數出現位置初始化為 -1。|每次先記餘數位置，再乘十算商及下一個餘數。|遇到零是有限小數；遇到舊餘數，兩個位置差就是循環長度。|加上小數點後每 50 字換行，再輸出判定句及空白行。',
'3/7 的除法會依序產生 428571，之後餘數又回到起點，所以印 .428571，下一行印 The last 6 digits repeat forever.，最後空一行。')

add(10699,'計算一個正整數有幾種不同的質因數。同一質數出現多次只算一種。',
'每行一個整數 n，讀到 0 結束。|例如 12=2×2×3，答案是 2 種。',
'每組輸出原始 n : 種數，冒號左右各留一個空白。',
'試除到平方根，除到一個質數時，把它的所有次方一起除掉。',r'''
    long long n; // 保存原數，輸出時仍需要
    while(cin >> n && n!=0) { // 0 結束
        long long x=n; int count=0; // x 用來分解，count 計算不同質數
        for(long long p=2;p*p<=x;p++) { // 只要檢查到剩餘數的平方根
            if(x%p==0) { // p 是一種質因數
                count++; // 這個 p 只計數一次
                while(x%p==0) x/=p; // 把 p 的所有次方除掉
            }
        }
        if(x>1) count++; // 剩下大於一的數，本身是最後一種質因數
        cout << n << " : " << count << "\n"; // 印原數和種類數
    }
''','先複製原始數字，保留它作輸出。|找到能整除的 p 就加一，接著把 p 全部除掉。|迴圈結束後若還剩大於 1 的數，再算一種。',
'12 先除掉兩個 2，剩下 3；2 和 3 各算一次，因此輸出 12 : 2。1 沒有任何質因數，答案是 0。')

add(412,'統計輸入整數中，有多少對互質，再利用互質比例估計 π。每一對是不同索引的兩個數，不需要約分或排序。',
'每組先給數量 n，再給 n 個正整數；n=0 結束。',
'若沒有互質數對，印 No estimate for this data set.。|否則印 sqrt(6×總對數/互質對數)，保留六位小數。',
'兩層迴圈枚舉 i<j，以最大公因數是否為 1 判斷互質。',r'''
    int n; // 一組資料內的數量
    while(cin >> n && n!=0) { // 0 是結束標記
        int a[100]; for(int i=0;i<n;i++) cin >> a[i]; // 一般陣列保存所有整數
        int coprime=0, pairs=n*(n-1)/2; // pairs 是所有不同數對數量
        for(int i=0;i<n;i++) for(int j=i+1;j<n;j++) { // 只算一次每個數對
            int x=a[i],y=a[j]; // 以副本計算最大公因數
            while(y!=0) { int r=x%y; x=y; y=r; } // 輾轉相除法
            if(x==1) coprime++; // gcd 為 1 就互質
        }
        if(coprime==0) cout << "No estimate for this data set.\n"; // 分母不能是零
        else cout << fixed << setprecision(6) << sqrt(6.0*pairs/coprime) << "\n"; // 浮點計算估計值
    }
''','用 n*(n-1)/2 求總數對數。|枚舉每個 i<j，使用輾轉相除法算 gcd。|gcd=1 的對數才加到 coprime。|沒有互質對就印指定句；其他情況算平方根並印六位小數。',
'若總共有 6 對，其中 4 對互質，估計值是 sqrt(6×6/4)=3，必須輸出 3.000000。')

add(993,'找出各位數字相乘等於 n 的最小非負整數；如果不存在就輸出 -1。',
'第一行 T 是組數，每組讀一個 n。|n 本身可能很大，但答案只由 0 到 9 的數字構成。',
'每組輸出一行最小答案，不加案例文字。',
'從 9 往下試除到 2，最後把收集到的數字由小到大排列。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 求每個 n 對應的最小整數
        long long n; cin >> n; // 讀目標乘積
        if(n<10) { cout << n << "\n"; continue; } // 個位數本身就是最小答案，包含 0 與 1
        string digits=""; // 保存分解得到的數字
        for(int d=9;d>=2;d--) { // 優先以大數字分解，讓位數盡量少
            while(n%d==0) { digits+=char('0'+d); n/=d; } // 同一個數字可以使用多次
        }
        if(n!=1) cout << "-1\n"; // 還有無法由個位數表示的質因數
        else { // 已成功分解
            reverse(digits.begin(),digits.end()); // 小數字放前面，得到最小整數
            cout << digits << "\n"; // 字串輸出也不用擔心答案整數型別大小
        }
    }
''','0 到 9 可以直接使用自己作答案。|其餘數字由 9 到 2 反覆試除，收集能用的數字。|如果剩餘值不是 1，表示無法達成。|把收集順序反過來，較小數字在前面。',
'n=36 可分解成 9 和 4，反過來印 49，比 66 小；n=17 無法用 2 到 9 組成，所以印 -1。')

add(516,'輸入一個數的質因數分解，先還原該數，再對它減一的結果重新分解，依質數由大到小輸出。',
'每組是一整行 p1 e1 p2 e2…，代表 p1^e1×p2^e2…；一行 0 結束。|每行必須獨立讀取，不能把下一行的因數讀進同一個數。',
'每組印一行質數與次方，質數由大到小，項目間一個空白，最後不加多餘空白。',
'getline 配合 stringstream，先做整數連乘，再用試除法分解 n-1。',r'''
    string line; // 保存完整一組質因數資料
    while(getline(cin,line) && line!="0") { // 一行 0 結束
        stringstream ss(line); long long n=1,p; int e; // n 逐步還原原始整數
        while(ss >> p >> e) for(int i=0;i<e;i++) n*=p; // p 乘自己 e 次
        n--; // 本題真正要分解的是原數減一
        long long prime[100]; int power[100],count=0; // 一般陣列保存質數與其出現次數
        for(long long d=2;d*d<=n;d++) { // 從小質因數開始試除
            if(n%d==0) { // 找到一種因數
                prime[count]=d; power[count]=0; // 開始記錄這個質數
                while(n%d==0) { n/=d; power[count]++; } // 除到不能再除，取得次方
                count++; // 這種質因數記錄完成
            }
        }
        if(n>1) { prime[count]=n; power[count]=1; count++; } // 可能剩最後一個較大質數
        for(int i=count-1;i>=0;i--) { // 反方向印出，所以質數由大到小
            if(i!=count-1) cout << " "; // 項目之間才放空白
            cout << prime[i] << " " << power[i]; // 每項是質數和次方
        }
        cout << "\n"; // 一組答案換行
    }
''','整行讀入，每次讀兩個數 p、e。|以迴圈把 p 乘 e 次還原原數，接著減一。|試除時記下每個質數與次方。|最後從陣列尾端往前印，滿足由大到小的要求。',
'輸入 2 3 代表 2^3=8；減一後是 7，因此這組輸出 7 1，而不是把原來的 8 再分解一次。')

add(446,'讀取兩個十六進位整數及加減符號，將它們印成固定十三位二進位，再印十進位運算結果。',
'第一行 T 是組數。|每組是十六進位字串、+ 或 -、另一個十六進位字串。',
'格式是十三位二進位 空白 運算符 空白 十三位二進位 = 十進位答案。|前導零不能省略，算式最後換行。',
'先以十六進位轉整數，然後連續除以二填入十三格陣列。',r'''
    int t; cin >> t; // 運算組數
    while(t--) { // 依序讀取算式
        string a,b; char op; cin >> a >> op >> b; // 十六進位先讀字串
        int x=stoi(a,nullptr,16), y=stoi(b,nullptr,16); // 指定基底 16，轉成一般整數
        printBits(x); cout << " " << op << " "; // 第一個數字與運算符號
        printBits(y); cout << " = "; // 第二個數字與等號
        if(op=='+') cout << x+y; else cout << x-y; // 答案以十進位輸出
        cout << "\n"; // 每個算式換行
    }
''','用 stoi 的第三個參數 16 將輸入轉成整數。|從陣列最後一格往前填入 n%2，並將 n 除以 2。|完整印出十三格，因此前導零自然保留。|根據符號做加法或減法，印一般十進位答案。',
'十六進位 A 是十進位 10，十三位二進位要寫 0000000001010；若加上 1，等號後印 11。',r'''
void printBits(int value) { // 將整數印成十三位二進位
    int bit[13]; // 一般陣列保存每一位
    for(int i=12;i>=0;i--) { bit[i]=value%2; value/=2; } // 由低位往前填
    for(int i=0;i<13;i++) cout << bit[i]; // 從高位完整印出，包含零
}
''')

add(11398,'依區塊長度解讀特殊的一進位編碼：單個 0 設定旗標 1，兩個 0 設旗標 0，更多個 0 就補上「區塊長度減二」個旗標位元。',
'以空白分隔區塊，所以一組數字可能橫跨多行。|# 表示本組編碼結束，~ 表示所有輸入結束。|二進位結果不超過 30 位。',
'每遇到 #，輸出目前二進位數的十進位值並重設狀態。|~ 不需要輸出。',
'每補一位 b，就用 value=value*2+b 更新，不必真的保存二進位字串。',r'''
    string block; int flag=0; long long value=0; // 保存目前區塊、旗標與答案
    while(cin >> block && block!="~") { // 用空白讀取，直到全部結束
        if(block=="#") { // 一組編碼讀完
            cout << value << "\n"; value=0; flag=0; // 輸出並重設下一組
        } else if(block.size()==1) flag=1; // 單個零把旗標改成一
        else if(block.size()==2) flag=0; // 兩個零把旗標改成零
        else { // 較長的區塊才真的產生位元
            for(int i=0;i<(int)block.size()-2;i++) value=value*2+flag; // 將旗標補到二進位尾端
        }
    }
''','先辨識 # 和 ~，不要當成零區塊。|長度一或二只改旗標，不產生數字。|長度 n>2 時重複 n-2 次，把旗標接到二進位尾端。|遇到 # 印十進位值並歸零。',
'0 0000 00 000 0 0000 產生 11、再接 0、再接 11，合起來是 11011，也就是十進位 27。')

add(11121,'將可能為負的十進位整數，轉成以 -2 為基底的表示法。每一位仍只能是 0 或 1。',
'第一行 T 是案例數，每組一個整數 n。|輸入可包含零與負數。',
'每組印 Case #k: 後接負二進位字串。|零直接印 0；其他答案不能有前導零或負號。',
'每輪先選 0 或 1 的餘數，再以 (n-bit)/(-2) 取得下一輪的商。',r'''
    int t; cin >> t; // 讀案例數
    for(int k=1;k<=t;k++) { // 案例從 1 開始
        long long n; cin >> n; string answer=""; // 用 long long 讓中間運算安全
        if(n==0) answer="0"; // 零也需要一位
        while(n!=0) { // 不斷取出最低位元
            int bit=(n%2+2)%2; // 即使 n 是負數，也得到非負的 0 或 1
            answer+=char('0'+bit); // 先把最低位放進字串
            n=(n-bit)/(-2); // 扣掉本位後再除以負二
        }
        reverse(answer.begin(),answer.end()); // 取位順序是由低到高，因此要反轉
        cout << "Case #" << k << ": " << answer << "\n"; // 印指定格式
    }
''','先處理零。|以 (n%2+2)%2 保證本位只有 0 或 1。|每次將 n 更新為 (n-bit)/(-2)，直到變成零。|收集的是低位到高位，反轉後再輸出。',
'十進位 2 的負二進位是 110，因為 1×4+1×(-2)+0=2；答案本身沒有負號。')

add(913,'每一列依序放 1、3、5…個連續奇數。給某列的奇數數量 N，求該列最後三個數的和，不能真的列出全部數字。',
'每行一個奇數 N，1<N<10^9，直到 EOF。',
'每筆印最後三個奇數的和，使用 long long 避免溢位。',
'第 k 列有 2k-1 個數，前 k 列總共有 k² 個數。',r'''
    long long n; // 列長最大接近十億，必須使用 long long
    while(cin >> n) { // 讀到 EOF
        long long k=(n+1)/2; // 第 k 列才有 n 個數
        long long last=2*k*k-1; // 前 k 列共 k² 個奇數，最後是第 k² 個奇數
        cout << 3*last-6 << "\n"; // 最後三個是 last、last-2、last-4
    }
''','由 N=2k-1 算出列編號 k。|前 k 列的數量和 1+3+…+(2k-1)=k²。|第 k² 個奇數是 2k²-1。|最後三個奇數相差二，加起來等於 3*last-6。',
'N=5 是第 3 列，前 3 列共有 9 個奇數，最後一個是 17，所以最後三個為 13、15、17，和為 45。')

add(880,'依題目的 Cantor 斜線順序，找第 i 個分數。此題每條斜線都由分子大到小排列，不是交替反向，也不需要約分。',
'每行一個正整數 i，一直讀到 EOF。',
'每組只印分子/分母，斜線兩側不加空白，不能將分數約分。',
'先找到第幾條斜線，再根據該斜線內的位置算分子與分母。',r'''
    long long n; // 要查詢的第幾項
    while(cin >> n) { // 查詢到 EOF
        long long diagonal=1, total=1; // 第一條斜線有一項
        while(total<n) { diagonal++; total+=diagonal; } // 累計到包含第 n 項的斜線
        long long offset=n-(total-diagonal); // offset 是本斜線第幾項，從一開始
        cout << diagonal-offset+1 << "/" << offset << "\n"; // 分子逐漸減少，分母逐漸增加
    }
''','第 d 條斜線有 d 項，累積項數為 d(d+1)/2。|找最小的 d，讓累積數至少等於 n。|扣掉前一條斜線為止的項數，得到 offset。|分子是 d-offset+1，分母是 offset，不約分。',
'前三條斜線依序是 1/1；2/1、1/2；3/1、2/2、1/3。所以第 6 項是 1/3，而中間的 2/2 不能改寫為 1/1。')

add(10161,'找出題目螺旋棋盤上第 n 隻螞蟻的座標。棋盤每一圈由平方數界定，不需要建立巨大二維陣列。',
'每行一個 n，0 結束；n 可達約二十億。',
'每組印 x y，中間一個空白。|座標從 1 開始，方向以原題棋盤為準。',
'找到包住 n 的最小平方 k²，再判斷落在這圈的哪一邊；奇數圈交換兩軸。',r'''
    long long n; // 位置可能很大，用 long long 計算平方
    while(cin >> n && n!=0) { // 0 結束
        long long k=sqrt((long double)n); // 先估計平方根
        while(k*k<n) k++; // 調整成向上取整的平方根
        long long offset=n-(k-1)*(k-1),x,y; // 本圈的位置，從一開始
        if(offset<=k) { x=offset; y=k; } // 本圈的第一條邊
        else { x=k; y=2*k-offset; } // 本圈的第二條邊
        if(k%2==1) swap(x,y); // 奇數圈和偶數圈方向相反
        cout << x << " " << y << "\n"; // 輸出座標
    }
''','k=ceil(sqrt(n)) 表示 n 落在第 k 圈。|扣掉上一圈的 (k-1)²，取得本圈 offset。|先按照偶數圈的規則分成兩條邊。|奇數圈交換 x、y，就能符合交替方向。',
'n=8 時 k=3，offset=4；先得到 x=3、y=2，再因 k 是奇數交換，答案是 2 3。')

add(10920,'給奇數大小的螺旋棋盤與編號 P，找出它在棋盤上的列與欄。列號由下往上增加，欄號由左往右增加。',
'每組一行 SZ P，SZ 為奇數且不超過 100000。|0 0 結束；P 可能超過 int，使用 long long。',
'固定印 Line = X, column = Y.。|逗號、空白、大小寫和句點都要保留。',
'每圈最大的奇數平方位在右上角，由該平方倒退就能找到所在邊。',r'''
    long long size,p; // 棋盤大小及螺旋編號
    while(cin >> size >> p && (size!=0 || p!=0)) { // 0 0 結束
        long long side=1; // 找到包含 p 的奇數邊長
        while(side*side<p) side+=2; // 邊長一圈增加二
        long long radius=side/2,center=size/2+1; // 本圈半徑和整個棋盤中心
        long long row=center+radius,col=center+radius; // 本圈最大平方在右上角
        long long back=side*side-p,edge=side-1; // 從最大平方倒退多少格，以及每邊步數
        if(edge!=0) { // 中心那一圈沒有邊，不需要移動
            long long move=min(back,edge); row-=move; back-=move; // 先沿右邊往下
            move=min(back,edge); col-=move; back-=move; // 再沿下邊往左
            move=min(back,edge); row+=move; back-=move; // 再沿左邊往上
            col+=back; // 最後沿上邊往右
        }
        cout << "Line = " << row << ", column = " << col << ".\n"; // 固定輸出格式
    }
''','找最小奇數 side，滿足 side²≥P。|中心在 (SZ/2+1,SZ/2+1)，side² 在本圈右上角。|算 back=side²-P，依序往下、往左、往上、往右退回。|每段最多移動 side-1 格，最後印原題指定句型。',
'3×3 棋盤的中心編號 1 在 (2,2)，編號 9 在右上角 (3,3)；編號 3 則在左上角 (3,1)。')

add(530,'計算從 n 個元素選 k 個、不考慮順序的組合數 C(n,k)。答案小於 2^31，但中間乘法需要更大的型別。',
'每行 n k，0 0 結束。|0≤k≤n，k=0 時答案是 1。',
'每組只輸出組合數，不加案例編號。',
'先用對稱性縮小 k，再逐步乘一個分子、除一個分母。',r'''
    long long n,k; // 中間乘法使用 long long
    while(cin >> n >> k && (n!=0 || k!=0)) { // 0 0 結束
        k=min(k,n-k); // C(n,k)=C(n,n-k)，使用較少的步數
        long long answer=1; // 選零個元素的方法只有一種
        for(long long i=1;i<=k;i++) answer=answer*(n-i+1)/i; // 每一步都是整數組合數
        cout << answer << "\n"; // 每組一行
    }
''','用 min(k,n-k) 減少乘除次數。|從答案 1 開始，第 i 步乘 n-i+1 再除 i。|不能先把分子各自除掉，否則整數除法會截斷。|使用 long long 保存中間乘積。',
'C(4,2) 從 1 開始，先乘 4 除 1 得 4，再乘 3 除 2 得 6，因此輸出 6。')

add(10943,'計算把 N 分成 K 個非負整數的有序方法數。允許零，順序不同算不同方法，答案對 1000000 取餘數。',
'每行 N K，兩者從 1 到 100，0 0 結束。|題目敘述雖提到小於 N，範例實際允許某一項等於 N。',
'每組輸出方法數 mod 1000000，不需要補前導零。',
'使用一般二維陣列，dp[k][n]=dp[k-1][n]+dp[k][n-1]。',r'''
    int dp[101][101]={}; // dp[k][n] 代表 k 個非負整數和為 n 的方法數
    for(int k=0;k<=100;k++) dp[k][0]=1; // 和為零只能全部填零
    for(int k=1;k<=100;k++) { // 逐步增加可使用的數量
        for(int n=1;n<=100;n++) dp[k][n]=(dp[k-1][n]+dp[k][n-1])%1000000; // 最後一項為零，或至少為一
    }
    int n,k; // 要查詢的總和與項數
    while(cin >> n >> k && (n!=0 || k!=0)) cout << dp[k][n] << "\n"; // 查表即可回答
''','先設 dp[k][0]=1，因為全部填零只有一種。|最後一項為零時，方法數是 dp[k-1][n]。|最後一項大於零時先拿掉一個 1，對應 dp[k][n-1]。|兩者相加取模，預先算完整張表。',
'N=20、K=2 時，第一項可以是 0 到 20，第二項就被決定，所以共有 21 種；0+20 和 20+0 是不同方法。')

add(729,'列出長度 N、恰好包含 H 個 1 的所有二進位字串，按字典順序由小到大輸出。',
'第一行 T 是案例數，每組讀 N H，1≤H≤N≤16。|輸入案例間可能有空白行，使用 cin 讀整數即可略過。',
'每個結果一行，保留字串開頭的零。|案例之間空一行，但不用在最前面多印空白行。',
'先排成所有 0 在前、1 在後，再依序取得下一個不同排列。',r'''
    int t; cin >> t; // 測試組數
    for(int k=0;k<t;k++) { // 逐案例產生字串
        int n,h; cin >> n >> h; // 字串長度和一的數量
        if(k>0) cout << "\n"; // 只有案例之間需要空行
        string s(n-h,'0'); s+=string(h,'1'); // 最小排列是零在前、一在後
        do { cout << s << "\n"; } while(next_permutation(s.begin(),s.end())); // 逐一得到下一個字典序排列
    }
''','建立 N-H 個 0 加上 H 個 1 的字串。|這個字串已經是最小字典序。|先輸出它，再反覆用 next_permutation 取得下一個不重複排列。|案例間補一個空白行。',
'N=4、H=2 時，依序是 0011、0101、0110、1001、1010、1100；每一行都固定四位且有兩個 1。')

add(10098,'將輸入字串的字母重新排列，列出所有不同的排列，依字典序輸出，重複字母不能造成重複答案。',
'第一行 T 是案例數，每組一個字串，長度不超過 10。',
'每個不同排列一行，案例結束後印一個空白行。|依字元的字典順序排列，不是依輸入原順序。',
'先排序字串，再用 next_permutation 產生下一個不同排列。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 逐字串處理
        string s; cin >> s; // 讀原始字串
        sort(s.begin(),s.end()); // 先從最小字典序開始
        do { cout << s << "\n"; } while(next_permutation(s.begin(),s.end())); // 每次取得下一個不同排列
        cout << "\n"; // 每組之後必須空一行
    }
''','先將字串的字元由小到大排序。|以 do/while 輸出最小排列及後續排列。|next_permutation 會自然避開相同字母造成的重複排列。|最後輸出空白行。',
'aab 只有 aab、aba、baa 三個不同排列，不是六個；三行輸出之後再空一行。')

add(10327,'求把數列由小到大排好所需的最少相鄰交換次數，答案就是逆序對數量。',
'每組先讀 n，再讀 n 個整數，直到 EOF。',
'每組固定印 Minimum exchange operations : X，其中 X 是最少交換次數。',
'兩層迴圈計算所有 i<j 且 a[i]>a[j] 的數對。',r'''
    int n; // 數列長度
    while(cin >> n) { // 組數不固定，讀到 EOF
        int a[1005]; for(int i=0;i<n;i++) cin >> a[i]; // 一般整數陣列
        long long count=0; // 計算逆序對
        for(int i=0;i<n;i++) for(int j=i+1;j<n;j++) if(a[i]>a[j]) count++; // 大數在小數前面就需要一次交換消除
        cout << "Minimum exchange operations : " << count << "\n"; // 注意冒號前後都有空白
    }
''','讀入陣列後不必真的排序。|枚舉每個前面的 i 與後面的 j。|若 a[i]>a[j] 就有一個逆序對。|逆序對總數就是最少相鄰交換次數。',
'3、1、2 有 (3,1)、(3,2) 兩個逆序對；把 3 逐步往後交換兩次即可排序，所以答案是 2。')

add(11369,'每購買三件商品，三件中最便宜的一件免費。可以自行分組，求最多能省多少錢。',
'第一行 T 是案例數。|每組先讀商品數 n，再讀 n 個價格。',
'每組只印最大折扣金額；未滿三件的最後一組沒有免費商品。',
'將價格排序，由最貴開始每三件一組，累加每組第三貴的價格。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 每次處理一批商品
        int n,a[20005]; cin >> n; // 商品數與價格陣列
        for(int i=0;i<n;i++) cin >> a[i]; // 讀各商品價格
        sort(a,a+n); // 價格由小到大排列
        long long discount=0; // 總折扣金額
        for(int i=n-3;i>=0;i-=3) discount+=a[i]; // 從最貴端分組，每組最便宜的那件免費
        cout << discount << "\n"; // 輸出最多省下的金額
    }
''','先把所有價格由小到大排序。|從尾端挑三件最貴商品，其免費商品是索引 n-3。|每次再往前移三格，直到不足三件。|把挑到的免費價格加總。',
'價格 1、2、3、4、5、6 時，把 6、5、4 分一組，3、2、1 分一組，免費的 4 與 1 合計省 5。')

add(11942,'檢查每組十個人的身高，是否整組由矮到高或整組由高到矮，不能中途改變方向。',
'第一行 T 是組數，每組恰好十個整數。',
'整份輸出先印一行 Lumberjacks:。|每組再印 Ordered 或 Unordered，大小寫必須正確。',
'同時記錄「仍可能遞增」和「仍可能遞減」兩個旗標。',r'''
    int t; cin >> t; cout << "Lumberjacks:\n"; // 題目要求的總標題只印一次
    while(t--) { // 一組固定十個人
        int a[10]; for(int i=0;i<10;i++) cin >> a[i]; // 保存身高
        bool up=true,down=true; // 起初兩種方向都有可能
        for(int i=1;i<10;i++) { // 比較每對相鄰的人
            if(a[i]<a[i-1]) up=false; // 降低就不可能整組遞增
            if(a[i]>a[i-1]) down=false; // 升高就不可能整組遞減
        }
        if(up || down) cout << "Ordered\n"; // 至少有一個方向成立
        else cout << "Unordered\n"; // 兩個方向都不成立
    }
''','輸出標題後，再逐組讀入十個整數。|相鄰比較發現下降就取消 up，發現上升就取消 down。|最後 up 或 down 任一成立就有序，兩者都不成立才無序。',
'1 到 10 依序增加是 Ordered；若中間把 5 和 6 對調，會同時出現上升與下降，變成 Unordered。')

add(11039,'樓層大小必須逐層變小，且相鄰樓層顏色必須交替。正數是藍色、負數是紅色，絕對值代表大小，求最多能選幾層。',
'第一行 T 是案例數。|每組先讀 n，再讀 n 個非零整數；絕對值互不相同，n 最多 500000。',
'每組輸出最高建築的樓層數，不需要輸出選擇的樓層。',
'按絕對值排序後，每次顏色改變就能多選一層。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 逐棟建築處理
        int n; cin >> n; // 可用樓層數
        for(int i=0;i<n;i++) cin >> floors[i]; // 使用全域一般陣列，避免大型區域陣列超過堆疊
        sort(floors,floors+n,smaller); // 依絕對值從小到大排序
        int count=1; // 至少能選一層
        for(int i=1;i<n;i++) { // 同顏色連續區間只挑一層
            if((floors[i]>0)!=(floors[i-1]>0)) count++; // 正負號改變就能增加一層
        }
        cout << count << "\n"; // 反過來擺放即可由大到小，層數不變
    }
''','正負號只表示顏色，排序必須比較 abs 值。|用全域陣列保存最多五十萬層。|排序後將相同顏色的一整段視為一組。|每次遇到相反顏色就增加一層，總組數就是答案。',
'依大小排序後若顏色是紅、紅、藍、藍、紅，就能從三段各選一層，最高是三層；同一段多選兩層會違反交替規則。',r'''
int floors[500005]; // 大型一般陣列放全域，供所有案例重複使用
bool smaller(int a,int b) { return abs(a)<abs(b); } // 比較樓層大小，不比較顏色正負
''')

add(12820,'計算有多少個 cool word：至少含兩種不同字母，且每種出現過的字母，其出現次數都互不相同。',
'每組先讀單字數 n，再讀 n 個小寫單字，長度最多 30。|沒有測試組數，讀到 EOF 為止。',
'每組印 Case k: 數量，案例從 1 開始。',
'用 26 格陣列計數，再用 31 格布林陣列檢查頻率是否重複。',r'''
    int n,k=0; // n 是單字數，k 是案例編號
    while(cin >> n) { // 一直讀到 EOF
        int answer=0; // 本組符合條件的單字數
        for(int i=0;i<n;i++) { // 讀每個單字
            string s; cin >> s; int count[26]={}; // count 記錄各字母出現次數
            for(int j=0;j<(int)s.size();j++) count[s[j]-'a']++; // 累計字母數量
            bool used[31]={},ok=true; int kinds=0; // used 記錄某個頻率是否出現過
            for(int j=0;j<26;j++) if(count[j]>0) { // 沒出現的字母不參與檢查
                kinds++; if(used[count[j]]) ok=false; // 相同頻率出現第二次就不符合
                used[count[j]]=true; // 記下這種頻率
            }
            if(ok && kinds>=2) answer++; // 同時滿足頻率不同且至少兩種字母
        }
        cout << "Case " << ++k << ": " << answer << "\n"; // 本組結果
    }
''','先統計 26 種字母的頻率。|只處理有出現的字母，順便計算字母種類數。|同一個頻率不能被兩種字母使用。|種類至少二且頻率不重複，才計入答案。',
'banana 有 a 三次、n 兩次、b 一次，三個頻率不同，是 cool word；只有 a 的字串即使沒有頻率衝突，也因種類不足而不合格。')

add(642,'將打亂的單字還原成字典裡所有可能的單字。每個字母的數量都必須相同，答案依字典順序排列。',
'先讀最多 100 個小寫字典單字，XXXXXX 結束字典。|接著讀查詢字，另一個 XXXXXX 結束全部輸入。',
'每個查詢列出所有符合單字，一字一行、由小到大。|若沒有答案印 NOT A VALID WORD。|每個查詢最後都印 ******。',
'字母排序後相同，就是相同字母組成的字；用一般字串陣列存字典。',r'''
    string dictionary[105],s; int n=0; // 一般字串陣列保存字典
    while(cin >> s && s!="XXXXXX") dictionary[n++]=s; // 讀字典直到第一個結束標記
    sort(dictionary,dictionary+n); // 原單字先按字典順序排序
    while(cin >> s && s!="XXXXXX") { // 讀所有查詢字
        sort(s.begin(),s.end()); bool found=false; // 排序查詢的字母，準備比較
        for(int i=0;i<n;i++) { // 依原單字排序的順序檢查字典
            string key=dictionary[i]; sort(key.begin(),key.end()); // 複製後排序，不改掉原單字
            if(key==s) { cout << dictionary[i] << "\n"; found=true; } // 字母及數量完全相同
        }
        if(!found) cout << "NOT A VALID WORD\n"; // 找不到任何合法字
        cout << "******\n"; // 每一組查詢都必須有結尾標記
    }
''','用字串陣列存原單字，並先把原單字排序。|將查詢字的字母排序，當成比對鍵。|每個字典字也取副本排序，等於比對鍵就輸出原單字。|沒有匹配字則印指定句，最後固定印六個星號。',
'aptr 排序後是 aprt，與 part、tarp、trap 的排序結果相同，所以要依序輸出 part、tarp、trap，再印 ******。')

add(496,'比較兩個整數集合的關係：相等、其中一個是真子集、完全不相交，或部分重疊但無包含關係。',
'每兩行是一組，第一行集合 A、第二行集合 B。|每行內的整數互不相同；整份資料行數為偶數，讀到 EOF。',
'只能印以下五種之一：A is a proper subset of B、B is a proper subset of A、A equals B、A and B are disjoint、I\'m confused!。',
'逐一檢查 A 的元素是否出現在 B，求交集大小後與兩邊元素數量比較。',r'''
    string first,second; // 每個集合佔一整行
    while(getline(cin,first) && getline(cin,second)) { // 兩行一起讀，空行也代表一個集合
        int n=0,m=0; stringstream sa(first),sb(second); // 準備將整行分成整數
        while(sa >> a[n]) n++; // 把 A 集合放進一般陣列
        while(sb >> b[m]) m++; // 把 B 集合放進一般陣列
        sort(b,b+m); int common=0; // B 排序後可快速搜尋
        for(int i=0;i<n;i++) if(binary_search(b,b+m,a[i])) common++; // 統計交集元素數量
        if(common==n && common==m) cout << "A equals B\n"; // 兩個集合完全相同
        else if(common==n) cout << "A is a proper subset of B\n"; // A 全在 B 中，且 B 比較大
        else if(common==m) cout << "B is a proper subset of A\n"; // B 全在 A 中，且 A 比較大
        else if(common==0) cout << "A and B are disjoint\n"; // 完全沒有共同元素
        else cout << "I'm confused!\n"; // 部分重疊但沒有包含關係
    }
''','每次完整讀入兩行，分別放入一般整數陣列。|將 B 排序，使用 binary_search 檢查每個 A 元素。|用共同數量與 n、m 比較，先檢查相等再檢查真子集。|最後才檢查不相交，其他是部分重疊。',
'A={1,2}、B={1,2,3} 時 common=2=n 但不等於 m，表示 A 是 B 的真子集；若 A={1,2}、B={2,3}，則印 I\'m confused!。',r'''
int a[100005],b[100005]; // 一般整數陣列放全域，保存兩個集合
''')

add(10730,'判斷 0 到 n-1 的排列中，是否找不到任何依索引順序出現的三項等差子序列。三項不必相鄰。',
'每組格式為 n: 後接 n 個互異整數，3≤n≤10000。|n=0 結束；冒號要額外用字元讀掉。',
'沒有等差三項印 yes，有等差三項印 no，全部小寫。',
'用位置陣列記錄每個值在哪裡，選前兩項後直接算第三項。',r'''
    int n; char colon; // n 後面緊接冒號
    while(cin >> n && n!=0) { // 零結束
        cin >> colon; int a[10005],position[10005]; // 讀掉冒號，建立值與位置陣列
        for(int i=0;i<n;i++) { cin >> a[i]; position[a[i]]=i; } // 每個值只出現一次
        bool ok=true; // 起初假設不存在等差三項
        for(int i=0;i<n && ok;i++) { // 選第一項的索引
            for(int j=i+1;j<n;j++) { // 選第二項，必須在第一項之後
                int third=2*a[j]-a[i]; // 等差條件：第三項=第二項的兩倍減第一項
                if(third>=0 && third<n && position[third]>j) { ok=false; break; } // 第三項真的出現在後面
            }
        }
        if(ok) cout << "yes\n"; else cout << "no\n"; // 注意 yes 表示完全找不到等差三項
    }
''','讀排列時同步記下 position[value]=index。|選任意 i<j 作前兩項，直接算出第三項需要的值。|若第三項存在且位置大於 j，就找到違規子序列。|找到一次即可停止並印 no，全部找不到才印 yes。',
'排列 0、2、1 的索引順序無法組成三項等差，所以 yes；0、1、2 已經是等差，應印 no。')

add(10935,'牌由上往下排成 1 到 n，每次丟掉最上面一張，再把新的最上面一張移到最下面，重複到剩一張。',
'每行一個 n，0 結束，n 最多 50。',
'每組兩行：Discarded cards: 後列出丟掉的牌；Remaining card: 後印最後的牌。|丟牌以逗號加空白分隔；沒有丟牌時冒號後不要多印空白。',
'用一般陣列加 head、tail 兩個索引模擬佇列。',r'''
    int n; // 起始牌數
    while(cin >> n && n!=0) { // 0 結束
        int q[200],head=0,tail=n; // q 保存牌堆，head 是最上面，tail 是下一個空位
        for(int i=0;i<n;i++) q[i]=i+1; // 依序放入 1 到 n
        cout << "Discarded cards:"; bool first=true; // 即使沒有丟牌也要印這一行
        while(tail-head>1) { // 只剩一張時停止
            if(first) cout << " "; else cout << ", "; // 第一張與後續張的分隔不同
            cout << q[head++]; first=false; // 丟掉最上面一張
            q[tail++]=q[head++]; // 再把新的最上面一張移到底部
        }
        cout << "\nRemaining card: " << q[head] << "\n"; // 最後剩下的牌
    }
''','以陣列先放入 1 到 n。|每輪先輸出 q[head] 並將 head 加一。|再將下一張複製到 q[tail]，同時增加 head、tail。|剩餘張數是 tail-head，等於一時結束。',
'n=4 時丟掉 1、移 2 到底；接著丟 3、移 4 到底；最後丟 2，剩下 4。n=1 時沒有任何丟牌。')

add(13190,'每種藥依固定間隔重複出現，列出最早的 K 次服藥事件。同時間發生時，依輸入順序的優先權排列。',
'第一行 T 是案例數。|每組先讀藥品數 n 和事件數 K，再讀 n 行「名稱 間隔」。|n≤3000、K≤10000，名稱不含空白，輸入越前面優先權越高。',
'每個事件一行「時間 名稱」，共輸出 K 行；各案例不用額外加空行。',
'用一般陣列記每種藥下次出現時間，每輪線性找最早的一種。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 每次處理一張處方
        int n,k; cin >> n >> k; // 藥品數與要列出的事件數
        string name[3005]; int period[3005]; long long next[3005]; // 名稱、間隔、下一次時間
        for(int i=0;i<n;i++) { cin >> name[i] >> period[i]; next[i]=period[i]; } // 第一次時間就是間隔
        for(int event=0;event<k;event++) { // 依序挑出 k 次事件
            int best=0; // 先假設第一種藥最早
            for(int i=1;i<n;i++) if(next[i]<next[best]) best=i; // 只在嚴格更早時更換，平手保留較前者
            cout << next[best] << " " << name[best] << "\n"; // 印時間與名稱
            next[best]+=period[best]; // 這種藥的下一次時間往後加一個間隔
        }
    }
''','第一輪每種藥的 next 都等於自己的 period。|由索引小到大找最早 next，相同時間不替換，保留優先權。|輸出找到的時間與名稱。|只更新被選中的那種藥，再重複 K 次。',
'間隔 20 的藥先出現在 20、40、60；間隔 30 的藥出現在 30、60。時間 60 平手時，先印輸入較早的藥。')

add(673,'判斷一行小括號和中括號是否平衡。除了左右數量要一致，種類及巢狀順序也必須正確；空字串是平衡的。',
'第一行 T 是案例數，接著讀 T 個完整行，包含可能的空白行。|必須先讀掉 T 之後的換行，再使用 getline。',
'每行輸出 Yes 或 No，只有第一個字母大寫。',
'用字元陣列作堆疊，左括號放入，右括號必須與頂端匹配。',r'''
    int t; cin >> t; string s; getline(cin,s); // 讀掉組數後面殘留的換行
    while(t--) { // 每個完整行都是一組，不能跳過空行
        getline(cin,s); char stack[100005]; int top=0; bool ok=true; // top 代表堆疊內的字元數
        for(int i=0;i<(int)s.size();i++) { // 由左往右檢查
            char c=s[i]; // 目前字元
            if(c=='(' || c=='[') stack[top++]=c; // 左括號放到頂端
            else if(c==')' || c==']') { // 只有右括號需要配對
                if(top==0) { ok=false; break; } // 沒有左括號可配
                char left=stack[--top]; // 取出最近的左括號
                if((c==')' && left!='(') || (c==']' && left!='[')) { ok=false; break; } // 種類不同
            }
        }
        if(top!=0) ok=false; // 還有左括號未配完
        if(ok) cout << "Yes\n"; else cout << "No\n"; // 輸出平衡結果
    }
''','讀掉 T 後面的換行，接著逐行處理，空行不能略過。|遇到左括號就放進陣列堆疊。|遇到右括號，檢查頂端是否同類且確實存在。|最後還有未配對的左括號也不合法。',
'([]) 可以由內到外完整配對，印 Yes；([)] 雖然數量相同，但 ) 遇到的頂端是 [，所以印 No。')

add(10010,'在字母棋盤中尋找每個單字，可以沿水平、垂直和斜線共八個方向。忽略大小寫，輸出最靠上、再最靠左的起點。',
'第一行 T 是案例數。|每組先讀列數 m、欄數 n，再讀 m 行棋盤，接著讀查詢數 q 和 q 個單字。|棋盤最多 50×50，輸入中的空白行可略過。',
'每個查詢輸出起點的列號與欄號，皆從 1 開始。|案例之間空一行，不能輸出方向或整個單字。',
'依列、欄順序枚舉起點，再依八方向逐字比較，第一個匹配就是答案。',r'''
    int t; cin >> t; // 案例數
    for(int test=0;test<t;test++) { // 每次處理一張棋盤
        int m,n; cin >> m >> n; string grid[55]; // m 列 n 欄的一般字串陣列
        for(int r=0;r<m;r++) { cin >> grid[r]; for(int c=0;c<n;c++) grid[r][c]=tolower(grid[r][c]); } // 統一小寫
        int q; cin >> q; // 查詢單字數
        if(test>0) cout << "\n"; // 不同案例之間空一行
        while(q--) { // 每次找一個字
            string word; cin >> word; for(int i=0;i<(int)word.size();i++) word[i]=tolower(word[i]); // 單字也轉小寫
            bool found=false; // 尚未找到起點
            for(int r=0;r<m && !found;r++) for(int c=0;c<n && !found;c++) { // 先上後下、先左後右
                for(int dr=-1;dr<=1 && !found;dr++) for(int dc=-1;dc<=1 && !found;dc++) { // 八個方向
                    if(dr==0 && dc==0) continue; // 原地不算一個方向
                    bool match=true; // 假設此起點與方向符合
                    for(int i=0;i<(int)word.size();i++) { // 逐字比較
                        int nr=r+dr*i,nc=c+dc*i; // 第 i 個字元所在位置
                        if(nr<0 || nr>=m || nc<0 || nc>=n || grid[nr][nc]!=word[i]) { match=false; break; } // 出界或不同就失敗
                    }
                    if(match) { cout << r+1 << " " << c+1 << "\n"; found=true; } // 找到的第一個起點最優先
                }
            }
        }
    }
''','棋盤和查詢字都先轉小寫，避免大小寫造成誤判。|起點依列、欄由小到大枚舉。|對八個方向檢查每一個字元，同時檢查邊界。|找到第一個合法起點就停止，輸出時把索引加一。',
'如果同一個字出現在第 2 列第 5 欄和第 3 列第 1 欄，要選 2 5；列號比欄號更優先，不能只挑最左邊。')

add(706,'以七段顯示器的格式，將輸入數字印成大小為 s 的 ASCII 圖形。數字間固定一格空白，每組之後空一行。',
'每組讀尺寸 s 和十進位數字字串；0 0 結束。|數字須以字串讀取，才能逐字顯示。',
'每一個數字寬 s+2、高 2s+3。|橫線用 -，直線用 |，未亮的部分用空白；同列數字間一格空白。|整個圖形輸出完後加一個空白行。',
'用 10×7 的一般陣列記錄每個數字哪些線段會亮，再按列畫出。',r'''
    int seg[10][7]={{1,1,1,0,1,1,1},{0,0,1,0,0,1,0},{1,0,1,1,1,0,1},{1,0,1,1,0,1,1},{0,1,1,1,0,1,0},{1,1,0,1,0,1,1},{1,1,0,1,1,1,1},{1,0,1,0,0,1,0},{1,1,1,1,1,1,1},{1,1,1,1,0,1,1}}; // 上、左上、右上、中、左下、右下、下
    int s; string number; // 線段尺寸與數字字串
    while(cin >> s >> number && s!=0) { // 0 0 結束
        for(int row=0;row<2*s+3;row++) { // 一共 2s+3 列
            for(int i=0;i<(int)number.size();i++) { // 逐一畫同一列的各數字
                if(i>0) cout << " "; // 數字之間一格空白
                int d=number[i]-'0'; // 取得目前數字
                if(row==0 || row==s+1 || row==2*s+2) { // 三條水平線的位置
                    int part=0; if(row==s+1) part=3; if(row==2*s+2) part=6; // 選上、中、下線段
                    cout << " "; // 水平線左側留空
                    for(int j=0;j<s;j++) { if(seg[d][part]) cout << '-'; else cout << ' '; } // 畫長度 s 的橫線
                    cout << " "; // 水平線右側留空
                } else { // 其餘列只可能有左右直線
                    int left=1,right=2; if(row>s+1) { left=4; right=5; } // 選上半部或下半部
                    if(seg[d][left]) cout << '|'; else cout << ' '; // 左直線
                    cout << string(s,' '); // 左右之間有 s 格空白
                    if(seg[d][right]) cout << '|'; else cout << ' '; // 右直線
                }
            }
            cout << "\n"; // 這一列畫完換行
        }
        cout << "\n"; // 整組圖形後空一行
    }
''','用表格記錄 0 到 9 的七條線段是否亮。|從第 0 列畫到第 2s+2 列。|上、中、下三列畫水平線，其他列畫左右直線。|每個數字寬 s+2，相鄰數字再多留一格空白。',
's=1 時，每個數字寬 3、高 5；數字 1 只有右上與右下直線亮，所以頂部、中部、底部的橫線都必須留白。')

add(10800,'把 R、F、C 組成的股價變化印成文字圖。R 用 /、F 用反斜線、C 用 _，並畫座標軸，不能有多餘空白列或行尾空白。',
'第一行 T 是組數，每組一個只含 R、F、C 的字串，長度不超過 50。',
'先印 Case #k:。|接著由上到下畫圖，縱軸是 |，圖前留一格空白；橫軸是 + 加上字串長度加二個 -。|每組最後空一行，所有列尾端多餘空白都必須刪掉。',
'用一般二維字元陣列畫線，記住真正使用到的最高與最低列。',r'''
    int t; cin >> t; // 案例數
    for(int k=1;k<=t;k++) { // 依序畫圖
        string s; cin >> s; char graph[110][55]; // 二維字元陣列，留足上下移動空間
        for(int r=0;r<110;r++) fill(graph[r],graph[r]+55,' '); // 先清成空白
        int height=55,low=110,high=0; // 從中間高度開始，避免出現負索引
        for(int c=0;c<(int)s.size();c++) { // 一個字元對應一欄
            if(s[c]=='F') height--; // 下降的反斜線位在較低那一列
            char mark='_'; if(s[c]=='R') mark='/'; if(s[c]=='F') mark='\\'; // 決定圖形字元
            graph[height][c]=mark; low=min(low,height); high=max(high,height); // 畫線並更新實際高度範圍
            if(s[c]=='R') height++; // 上升線畫完後，高度才加一
        }
        cout << "Case #" << k << ":\n"; // 每個圖的案例標題
        for(int r=high;r>=low;r--) { // 較高的列先印
            string line="| "; // 縱軸和圖之間留一格
            for(int c=0;c<(int)s.size();c++) line+=graph[r][c]; // 加上本列的完整內容
            while(line.back()==' ') line.pop_back(); // 刪除行尾多餘空白
            cout << line << "\n"; // 印本列
        }
        cout << "+" << string(s.size()+2,'-') << "\n\n"; // 橫軸和每組後的空白行
    }
''','把起始高度放在陣列中間，不必處理負索引。|F 先降低再畫反斜線；R 先畫斜線再增加高度；C 在原高度畫底線。|只輸出實際使用到的最高到最低列。|刪掉每列尾端空白，再畫橫軸及空白行。',
'單字串 RF 會先向上再向下，兩個線段位在相同圖形列，畫成 /\\；橫軸長度是 2+2=4 個 -。')

add(10018,'先把數字的各位順序反轉，再與原數相加；若結果不是回文就繼續，輸出加法次數和最後的回文。',
'第一行 T 是組數，接著每組一個非負整數。|題目保證不到 1000 次加法就能找到答案，答案不超過 4294967295。',
'每組輸出次數與最後回文數，中間一個空白。|依 reverse-and-add 流程至少先做一次加法，再檢查結果。',
'用除以十與取餘數反轉數字；中間運算用 long long。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 每次處理一個數
        long long n; cin >> n; int count=0; // 保存目前數字與加法次數
        do { n+=reversed(n); count++; } while(n!=reversed(n)); // 先做反轉加法，再檢查回文
        cout << count << " " << n << "\n"; // 印次數和最後結果
    }
''','reversed 函式逐位取出 n%10，再放到反轉數的尾端。|每次加上反轉數，次數加一。|相加後若正反相同就結束。|使用 long long，不能只用有號 int 保存結果。',
'195 加 591 得 786；再加 687 得 1473；再加 3741 得 5214；最後加 4125 得回文 9339，輸出 4 9339。',r'''
long long reversed(long long n) { // 反轉十進位各位數字
    long long value=0; // 反轉結果由零開始
    while(n>0) { value=value*10+n%10; n/=10; } // 每次拿原數最後一位接到答案後面
    return value; // 回傳反轉數
}
''')

add(11743,'使用 Luhn 規則檢查十六位信用卡號：由左往右第 1、3、5…位乘二，將各位數相加，再加上其餘位數，總和可被十整除才有效。',
'第一行 T 是卡號數。|每組輸入四段四位數，必須用字串讀取，保留前導零。',
'每組只印 Valid 或 Invalid，只有第一字母大寫。',
'將四段合併成十六字元，偶數索引位置乘二，超過九就減九。',r'''
    int t; cin >> t; // 卡號筆數
    while(t--) { // 每次檢查一張卡
        string s="",part; // 合併成完整十六位數字
        for(int i=0;i<4;i++) { cin >> part; s+=part; } // 字串可保留每段的零
        int sum=0; // 檢查碼的總和
        for(int i=0;i<16;i++) { // 索引零對應最左邊第 1 位
            int value=s[i]-'0'; // 字元轉數值
            if(i%2==0) { value*=2; if(value>9) value-=9; } // 乘二後兩位數的數字和等於減九
            sum+=value; // 加入總和
        }
        if(sum%10==0) cout << "Valid\n"; else cout << "Invalid\n"; // 總和必須是十的倍數
    }
''','四段都用字串讀，再連接成完整卡號。|索引 0、2、4…的位數乘二。|若乘二後超過九，減九就等同把十位與個位相加。|全部加總後檢查是否能被十整除。',
'某一個需加倍的位置是 8，乘二得到 16，應加入 1+6=7；直接加 16 會算錯。')

add(10258,'根據競賽提交紀錄排出排行榜。解題多者優先，解題數相同時總罰時少者優先，再相同時隊伍編號小者優先。',
'第一行 T 是案例數，之後以空白行分隔案例。|每筆紀錄為隊伍、題號、時間、結果字母。|C 是答對、I 是錯誤；其他結果不加罰時，但表示隊伍有參賽。',
'每個出現過的隊伍輸出「隊伍編號 解題數 總罰時」。|一題只計第一次 C；其之前每次 I 加 20 分鐘，沒解出的題不計入總罰時。|案例之間空一行。',
'用一般二維陣列保存每隊每題的錯誤次數和是否解出，再排序一般結構陣列。',r'''
    int t; cin >> t; string line; getline(cin,line); getline(cin,line); // 讀掉組數換行和第一個空白行
    for(int test=0;test<t;test++) { // 逐場競賽處理
        int wrong[101][10]={},solved[101]={},penalty[101]={}; // 錯誤次數、解題數、罰時
        bool accepted[101][10]={},active[101]={}; // 各題是否已解出，以及隊伍有沒有參賽
        while(getline(cin,line) && !line.empty()) { // 空行代表本場結束
            stringstream ss(line); int id,p,time; char result; ss >> id >> p >> time >> result; // 拆開提交紀錄
            active[id]=true; // 所有結果字母都表示該隊參賽
            if(accepted[id][p]) continue; // 已解出的題不再改變成績
            if(result=='I') wrong[id][p]++; // 錯誤先累積，解出時才真正加罰時
            if(result=='C') { accepted[id][p]=true; solved[id]++; penalty[id]+=time+20*wrong[id][p]; } // 第一次答對才計分
        }
        Team team[101]; int count=0; // 一般結構陣列保存要輸出的隊伍
        for(int id=1;id<=100;id++) if(active[id]) team[count++]={id,solved[id],penalty[id]}; // 未參賽者不列入
        sort(team,team+count,better); // 按解題數、罰時、編號排序
        if(test>0) cout << "\n"; // 兩場排行榜之間空一行
        for(int i=0;i<count;i++) cout << team[i].id << " " << team[i].solved << " " << team[i].penalty << "\n"; // 每隊一行
    }
''','所有提交者都先標記為參賽。|未解題時，I 只累積錯誤，第一次 C 才加入時間和錯誤罰時。|已經 C 的題，後續提交全部忽略。|將參賽隊伍整理成結構陣列，依三層規則排序輸出。',
'某隊第 10 分鐘答錯、第 30 分鐘答對同一題，這題計 30+20=50 分鐘；另一題答錯卻沒解出，不會再增加總罰時。',r'''
struct Team { int id,solved,penalty; }; // 每隊只需要保存三個數值
bool better(Team a,Team b) { // 排行榜比較規則
    if(a.solved!=b.solved) return a.solved>b.solved; // 解題多的排前面
    if(a.penalty!=b.penalty) return a.penalty<b.penalty; // 罰時少的排前面
    return a.id<b.id; // 最後以編號小者優先
}
''')

add(478,'判斷每個點嚴格位在哪些矩形、圓或三角形內部。邊界上的點不算內部，一個點可能同時位在多個圖形中。',
'先逐行讀圖形：r 後接左上與右下四個座標；c 後接圓心與半徑；t 後接三個頂點六個座標。|* 結束圖形，接著讀測試點，9999.9 9999.9 結束且不輸出。',
'對每個包含該點的圖形，依輸入順序印 Point i is contained in figure j。|完全沒有時印 Point i is not contained in any figure。|點與圖形都從 1 編號，句尾不加句點。',
'矩形比較四邊、圓比較平方距離、三角形以三條邊的叉積是否同號判斷。',r'''
    char type[15],c; double a[15][6]; int n=0; // 一般陣列保存圖形種類及參數
    while(cin >> c && c!='*') { // * 之前都是圖形
        type[n]=c; int count=6; if(c=='r') count=4; if(c=='c') count=3; // 各種圖形所需參數數量
        for(int j=0;j<count;j++) cin >> a[n][j]; // 依原順序保存座標與半徑
        n++; // 圖形數量增加
    }
    double x,y,eps=1e-9; int point=0; // eps 用來處理浮點誤差
    while(cin >> x >> y && !(x==9999.9 && y==9999.9)) { // 特殊點只代表結束
        point++; bool found=false; // 測試點從一編號
        for(int i=0;i<n;i++) { // 檢查所有圖形，不能找到一個就停止
            bool inside=false; // 起初視為不在內部
            if(type[i]=='r') inside=x>a[i][0]+eps && x<a[i][2]-eps && y<a[i][1]-eps && y>a[i][3]+eps; // 嚴格在四邊之間
            if(type[i]=='c') inside=(x-a[i][0])*(x-a[i][0])+(y-a[i][1])*(y-a[i][1])<a[i][2]*a[i][2]-eps; // 不取平方根也能比較
            if(type[i]=='t') { // 三角形要在三條邊的同一側
                double s1=cross(a[i][0],a[i][1],a[i][2],a[i][3],x,y); // 第一條邊的方向
                double s2=cross(a[i][2],a[i][3],a[i][4],a[i][5],x,y); // 第二條邊的方向
                double s3=cross(a[i][4],a[i][5],a[i][0],a[i][1],x,y); // 第三條邊的方向
                inside=(s1>eps && s2>eps && s3>eps) || (s1< -eps && s2< -eps && s3< -eps); // 全正或全負，且不在邊上
            }
            if(inside) { cout << "Point " << point << " is contained in figure " << i+1 << "\n"; found=true; } // 依圖形編號輸出
        }
        if(!found) cout << "Point " << point << " is not contained in any figure\n"; // 沒有任何包含關係
    }
''','以種類字母決定要讀 3、4 或 6 個參數。|矩形用嚴格不等式；圓用距離平方小於半徑平方。|三角形依三條有向邊做叉積，三個值必須同號且不能接近零。|檢查全部圖形，全部失敗才印不包含的句子。',
'一個點如果同時在圖形 2 和圖形 5 中，就要印兩行；如果剛好在矩形邊上、圓周或三角形邊上，都不能算在內部。',r'''
double cross(double ax,double ay,double bx,double by,double x,double y) { // 計算邊 AB 與測試點方向的叉積
    return (bx-ax)*(y-ay)-(by-ay)*(x-ax); // 正負代表位於邊的不同側，零代表共線
}
''')

add(10365,'給 n 個單位立方塊，將它們排成長寬高皆為整數的長方體，求最小外表面積。不能留下空格。',
'第一行 T 是案例數，每組給正整數 n。',
'每組輸出最小表面積 2(ab+ac+bc)。|長寬高乘積必須恰好等於 n。',
'只枚舉 a≤b≤c，第三邊由 n/(a*b) 決定。',r'''
    int t; cin >> t; // 案例數
    while(t--) { // 每次找一個體積的最佳形狀
        int n; cin >> n; int best=INT_MAX; // n 是體積，best 保存最小面積
        for(int a=1;a*a*a<=n;a++) { // 最短邊不超過立方根
            for(int b=a;a*b*b<=n;b++) { // 第二邊至少是 a，且第三邊不能更短
                if(n%(a*b)!=0) continue; // 長寬乘積必須整除體積
                int c=n/(a*b); // 剩下的高度被唯一決定
                best=min(best,2*(a*b+a*c+b*c)); // 比較六個面的總面積
            }
        }
        cout << best << "\n"; // 輸出最小值
    }
''','為避免重複，設定 a≤b≤c。|枚舉最短邊 a，並讓 a³≤n。|枚舉 b，若 a*b 能整除 n，就求 c。|計算 2(ab+ac+bc)，持續取最小值。',
'n=8 時，2×2×2 的表面積是 24，優於 1×2×4 的 28，所以答案為 24。')

add(1225,'把 1 到 n 依序寫在一起，統計 0 到 9 每個數字出現幾次。不是只統計 n 本身。',
'第一行 T 是組數，每組一個正整數 n，題目範圍不超過 10000。',
'每組輸出十個次數，依 0 到 9 排列，中間一個空白。|一組只佔一行。',
'直接枚舉 1 到 n，再反覆用除十與餘十取出每位數。',r'''
    int t; cin >> t; // 組數
    while(t--) { // 每組重新計數
        int n,count[10]={}; cin >> n; // 十格陣列統計各數字
        for(int i=1;i<=n;i++) { // 依序檢查所有 1 到 n 的整數
            int x=i; // 用副本取位，不改到迴圈變數 i
            while(x>0) { count[x%10]++; x/=10; } // 最後一位加一，再去掉最後一位
        }
        for(int d=0;d<10;d++) { if(d>0) cout << " "; cout << count[d]; } // 按 0 到 9 輸出
        cout << "\n"; // 一組完成換行
    }
''','每組先把十格 count 清成零。|枚舉 i=1 到 n，以副本 x 取各位數。|count[x%10] 加一，再讓 x 除以十。|最後按數字順序輸出十個計數。',
'n=10 時，1 到 9 各出現一次，10 再多出一個 1 和一個 0，因此 0 出現 1 次、1 出現 2 次，2 到 9 各 1 次。')

add(11728,'給定正整數 S，找出所有正因數總和恰好等於 S 的最大整數 n。如果沒有這樣的 n，輸出 -1。',
'每行一個 S，1≤S≤1000；0 結束。',
'每組印 Case k: 答案，案例從 1 開始。|同一個 S 可能有多個解，必須取最大 n。',
'先枚舉 n=1 到 1000，計算因數和，再用陣列記每個和所對應的最大 n。',r'''
    int answer[1001]; fill(answer,answer+1001,-1); // -1 代表尚未找到對應整數
    for(int n=1;n<=1000;n++) { // 因數和至少等於 n，所以查到一千已足夠
        int sum=0; // 本整數所有正因數的和
        for(int d=1;d<=n;d++) if(n%d==0) sum+=d; // 包含一和自己
        if(sum<=1000) answer[sum]=n; // n 由小到大，所以後寫入的就是最大解
    }
    int s,k=0; // 讀取查詢並編案例號
    while(cin >> s && s!=0) cout << "Case " << ++k << ": " << answer[s] << "\n"; // 直接查表輸出
''','把答案陣列初始化為 -1。|對每個 n 計算全部正因數和。|把 answer[sum] 設成 n，因為 n 遞增，最後會保留最大解。|每次查詢直接輸出陣列內容。',
'n=6 的正因數為 1、2、3、6，總和是 12；若查詢 S=12，就要在所有因數和為 12 的數中選最大者，而不只是遇到第一個就停。')

add(11352,'國王從 A 到 B，每步可往八個相鄰格移動。不能踩敵方馬的位置，也不能踩被馬攻擊的位置；A、B 即使被攻擊仍允許站立。求最短步數。',
'第一行 T 是案例數。|每組先讀列數 M、欄數 N，再讀 M 行棋盤，最多 100×100。|Z 是敵方馬、. 是空格，且恰好各有一個 A 和 B。',
'能到達印 Minimal possible length of a trip is L。|不能到達印 King Peter, you can\'t go now!。|前一句結尾不加句點，後一句要有驚嘆號。',
'先標記所有危險格，再用一般陣列佇列做 BFS，第一次到達 B 的距離就是最短。',r'''
    int horseR[8]={-2,-2,-1,-1,1,1,2,2},horseC[8]={-1,1,-2,2,-2,2,-1,1}; // 馬的八種跳法
    int t; cin >> t; // 案例數
    while(t--) { // 每次處理一個森林棋盤
        int m,n; cin >> m >> n; char grid[105][105]; // 一般二維字元陣列
        bool bad[105][105]={}; int distance[105][105]; // 危險標記與最短距離
        int ar=0,ac=0,br=0,bc=0; // 起點與終點座標
        for(int r=0;r<m;r++) { // 讀入全部棋盤
            cin >> grid[r]; fill(distance[r],distance[r]+n,-1); // -1 表示尚未走到
            for(int c=0;c<n;c++) { // 尋找起終點
                if(grid[r][c]=='A') { ar=r; ac=c; } // 起點
                if(grid[r][c]=='B') { br=r; bc=c; } // 終點
            }
        }
        for(int r=0;r<m;r++) for(int c=0;c<n;c++) if(grid[r][c]=='Z') { // 每匹馬都要標記
            bad[r][c]=true; // 馬所在格不可站立
            for(int k=0;k<8;k++) { // 標記馬能跳到的八個位置
                int nr=r+horseR[k],nc=c+horseC[k]; // 被攻擊格
                if(nr>=0 && nr<m && nc>=0 && nc<n) bad[nr][nc]=true; // 只記錄棋盤內的位置
            }
        }
        bad[ar][ac]=false; bad[br][bc]=false; // 題目特別允許 A 和 B 位在攻擊範圍內
        int qr[10005],qc[10005],head=0,tail=0; // 一般陣列實作 BFS 佇列
        qr[tail]=ar; qc[tail++]=ac; distance[ar][ac]=0; // 起點距離為零並先加入佇列
        while(head<tail && distance[br][bc]==-1) { // 還有位置可處理且尚未找到終點
            int r=qr[head],c=qc[head]; head++; // 取出目前最早發現的位置
            for(int dr=-1;dr<=1;dr++) for(int dc=-1;dc<=1;dc++) { // 國王可往八個相鄰方向
                if(dr==0 && dc==0) continue; // 原地不算一步
                int nr=r+dr,nc=c+dc; // 準備走到的格子
                if(nr<0 || nr>=m || nc<0 || nc>=n || bad[nr][nc] || distance[nr][nc]!=-1) continue; // 出界、危險或已走過都略過
                distance[nr][nc]=distance[r][c]+1; // BFS 第一次找到的位置就是最短距離
                qr[tail]=nr; qc[tail++]=nc; // 加入佇列等之後處理
            }
        }
        if(distance[br][bc]==-1) cout << "King Peter, you can't go now!\n"; // 沒有安全路徑
        else cout << "Minimal possible length of a trip is " << distance[br][bc] << "\n"; // 印最短步數
    }
''','先讀完棋盤，找出 A、B 和所有 Z。|馬的八種跳法先全部標為危險，再把 A、B 清回可走，這是原題例外規則。|以兩個一般整數陣列保存 BFS 等待座標，distance=-1 表示沒走過。|每次從佇列前端取出一格，擴展八個合法鄰居。|終點第一次被發現的距離最短；始終是 -1 就無法到達。',
'A、B 若相鄰，即使馬能攻擊 B，仍可直接走一步；這是因為原題明確排除 A、B 的被攻擊限制，不能把終點永久封鎖。')
