"""Build a self-contained Traditional Chinese lexicon; network is only needed for maintenance."""
from pathlib import Path
import csv
import json
import os
import re
import shutil
from opencc import OpenCC

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(os.environ["TEMP"]) / "cpe-ecdict"
OUT = ROOT / "dist"
converter = OpenCC("s2twp")
catalog_text = (OUT / "catalog.js").read_text(encoding="utf-8")
catalog = json.loads(catalog_text.split("=",1)[1].strip().removesuffix(";"))
statements_text = (OUT / "statements.js").read_text(encoding="utf-8")
statements = json.loads(statements_text.split("=",1)[1].strip().removesuffix(";"))
needed = set()
for p in {p['id']:p for p in catalog.get('legacyProblems',[])+catalog['problems']}.values():
    blocks = statements["problems"][str(p["id"])]["blocks"]
    text = " ".join([p["title"],*[b.get("text",b.get("sample",b.get("heading",""))) for b in blocks],p["sample"]["input"],p["sample"]["output"]])
    needed.update(w.lower() for w in re.findall(r"[A-Za-z]+(?:['-][A-Za-z]+)*",text))
entries = {}
forms = {}
def rank(value):
    try: return int(value or 0)
    except ValueError: return 0
with (SOURCE / "ecdict.csv").open(encoding="utf-8-sig",newline="") as stream:
    for row in csv.DictReader(stream):
        word = row["word"].lower().strip()
        if not re.fullmatch(r"[a-z]+(?:['-][a-z]+)*",word) or len(word)>40:
            continue
        common = ((0 < rank(row["frq"]) <= 12000) or
                  (0 < rank(row["bnc"]) <= 12000) or row["oxford"]=="1" or rank(row["collins"])>=3)
        if not common and word not in needed:
            continue
        translation = row["translation"].replace("\\n","\n").strip()
        if not translation:
            continue
        if word in entries and row["word"] != word:
            continue
        lines = [line.strip() for line in translation.splitlines() if line.strip()]
        meaning = converter.convert("\n".join(lines[:3]))[:420]
        entries[word] = meaning
        for item in row["exchange"].split("/"):
            if ":" not in item: continue
            category,value = item.split(":",1)
            if category in {"p","d","i","3","r","t","s"}:
                for variant in value.split(","):
                    if re.fullmatch(r"[a-z]+",variant): forms.setdefault(variant,word)
# Keep the computing sense clear for the problem reader.
overrides = {
"input":"輸入；程式接收的資料或測資",
"output":"輸出；程式產生的結果",
"integer":"整數（不含小數部分的數）",
"integers":"整數（integer 的複數）",
"string":"字串；由字元組成的序列",
"character":"字元；文字中的一個符號",
"array":"陣列",
"matrix":"矩陣",
"binary":"二進位的；只使用 0 和 1 的",
"decimal":"十進位的；小數",
"hexadecimal":"十六進位的",
"base":"進位制的底數；基底",
"digit":"數字位；0 到 9 等用來表示數值的符號",
"bit":"位元；二進位的一位",
"prime":"質數；只能被 1 與自身整除的正整數",
"divisible":"可整除的；能被某數整除的",
"divisor":"因數；除數",
"remainder":"餘數",
"modulo":"取餘數；模數運算",
"gcd":"最大公因數（greatest common divisor）",
"eof":"輸入結束；檔案結尾（end of file）",
"ascii":"ASCII 字元編碼",
"parity":"奇偶性；同位檢查",
"carry":"進位；加法中超出某一位數的部分",
"sequence":"序列；依順序排列的一串資料",
"multiset":"多重集合；允許元素重複的集合",
"pairwise":"成對的；兩兩之間的",
"adjacent":"相鄰的",
"inclusive":"包含兩端點的；例如 [a,b] 包含 a 和 b",
"non-negative":"非負的；大於或等於 0",
"non":"非；不（常用於複合字前綴）",
"positive":"正的；正數的",
"negative":"負的；負數的",
"ascending":"遞增的；由小到大",
"descending":"遞減的；由大到小",
"increasing":"遞增的；逐漸增加的",
"decreasing":"遞減的；逐漸減少的",
"derivative":"導數；微分後的函數或數值",
"coefficient":"係數",
"polynomial":"多項式",
"symmetric":"對稱的",
"vertex":"頂點",
"vertices":"頂點（vertex 的複數）",
"coordinate":"座標；協調",
"chord":"弦；圓上兩點間的線段",
"arc":"弧；圓周上的一段",
"radius":"半徑",
"grid":"網格；格子地圖",
"row":"列；橫向的一排",
"column":"欄；直向的一排",
"query":"查詢；一筆要回答的問題",
"queries":"查詢（query 的複數）",
"case":"測試案例；情況",
"cases":"測試案例（case 的複數）",
"test":"測試；檢查",
"sample":"範例；樣本",
"code":"程式碼；代碼",
"sentence":"句子",
"frequency":"頻率；出現次數",
"frequencies":"頻率；出現次數（frequency 的複數）",
"occurrence":"出現；一次出現紀錄",
"occurrences":"出現次數；多次出現",
"quote":"引號；引用",
"quotes":"引號；引用（quote 的複數或動詞變化）",
"backtick":"反引號（鍵盤上的反引號符號）",
"backticks":"反引號（backtick 的複數）",
"apostrophe":"單引號；撇號",
"clockwise":"順時針的；順時針方向",
"counterclockwise":"逆時針的；逆時針方向",
"emirp":"反質數；數字反轉後是另一個不同質數的質數",
"fibonacci":"費波那契；費氏數列",
"fib":"費氏進位表示（Fibonacci base 的縮寫）",
"fibonaccimal":"費氏進位的；以費氏數列表示數字的",
"bangla":"孟加拉語；孟加拉數字",
"kuti":"千萬；孟加拉數字單位（10,000,000）",
"lakh":"十萬；孟加拉數字單位（100,000）",
"hajar":"千；孟加拉數字單位（1,000）",
"shata":"百；孟加拉數字單位（100）",
"hartal":"罷工；停工抗議",
"hartals":"罷工；停工抗議（hartal 的複數）",
"qwerty":"QWERTY 鍵盤排列",
"tex":"TeX 排版系統",
"cryptanalysis":"密碼分析",
"saxophone":"薩克斯風",
"alto":"中音的；中音聲部",
"eb":"降 E（音樂調性）",
"cola":"可樂",
"vito":"維托（人名）",
"vito's":"維托的（人名所有格）",
"hashmat":"哈什馬特（人名）",
"flatworld":"平面世界；題目中的格子世界",
"minesweeper":"踩地雷遊戲",
"deg":"度（角度單位）",
"min":"分（角度單位，1 度 = 60 分）；分鐘；最小值的縮寫",
"km":"公里（kilometre 的縮寫）",
"bis":"再次；第二個（常見於題名或編號）",
"jolly":"快樂的；本題中指相鄰差值符合條件的序列",
"doomsday":"世界末日；Doomsday algorithm 為一種星期計算方法",
"doom":"厄運；毀滅",
"n":"字母 n；題目中常代表數量、整數或變數",
"m":"字母 m；題目中的變數或數量",
"x":"字母 x；題目中的變數或座標",
"y":"字母 y；題目中的變數或座標",
"z":"字母 z；題目中的變數或座標",
"t":"字母 t；常表示測試組數或時間",
"i":"我（代名詞）；題目中也可代表索引或變數 i",
"j":"字母 j；題目中的索引或變數",
"p":"字母 p；題目中可表示機率或其他變數",
"s":"字母 s；題目中的變數或數量",
"r":"字母 r；題目中可表示列或半徑",
"c":"字母 c；題目中可表示欄、字元或音符",
"l":"字母 L；機器人指令中表示左轉",
"uval":"UVA（題庫名稱）",
"uva":"UVA Online Judge 線上程式評判題庫",
"b":"字母 B；題目中的變數、代號或音符",
"d":"字母 D；題目中的變數、日期或音符",
"e":"字母 E；題目中的變數、方向或音符",
"f":"字母 F；題目中的變數或音符",
"g":"字母 G；題目中的變數或音符",
}
entries.update(overrides)
entries.update({
    "a":"一個；一（不定冠詞）",
    "absolute-distance":"絕對距離；差值取絕對值後的距離",
    "constant-acceleration":"等加速度的；加速度保持不變的",
    "digit-sum":"各位數字的總和",
    "fibonacci-base":"費氏進位制",
    "four-character":"長度為四個字元的",
    "mine-count":"地雷數量",
    "no-love":"無愛的；本題指定的否定判定字樣",
    "non-adjacent":"不相鄰的",
    "non-symmetric":"不對稱的",
    "upper-right":"右上角；右上方的",
})
for token in ["aaaaaaaaaa","aaabbc","aaccaaaaaa","abbbaaaaaa"]:
    entries[token]="範例測資中的字元序列，並非一般英文單字。"
for token in ["bagfedc","cbcadcbcbccbcbabccbcbabae","cdefgab"]:
    entries[token]="範例中的薩克斯風音符序列。"
for token in ["frrfllffrrfll","llffflflfl","rfrfrfrf"]:
    entries[token]="機器人指令序列：L 為左轉，R 為右轉，F 為前進。"
entries["dyt"]="鍵盤解碼題範例中的加密字串。"
entries.update({
    "backquote":"反引號（ASCII 96）", "beeper-pickers":"撿取蜂鳴器的機器人；原文範例中的機器人類型",
    "cycle-length":"循環長度；包含起點與最後的 1 的數字個數", "hour-online":"在線一小時；連線一小時",
    "double-quote":"雙引號", "double-quotes":"雙引號", "left-double-quote":"左雙引號；開頭雙引號",
    "right-double-quote":"右雙引號；結尾雙引號", "left-single-quote":"左單引號",
    "left-single-quotes":"左單引號", "right-single-quote":"右單引號", "right-single-quotes":"右單引號",
    "lower-left":"左下方", "multi-digit":"多位數的", "nine-degree":"九度數；將各位數相加直到得到 9 所需的次數",
    "non-leap":"非閏年的", "non-prime":"非質數的", "nxn":"N 乘 N；N 列 N 行的矩陣大小",
    "two-character":"兩個字元的", "two-integer":"兩個整數的", "un-oriented":"無方向的；無向的",
    "waiting-maids":"侍女；女僕", "world-known":"世界知名的", "catalogo":"目錄；清單（義大利文）",
    "madamina":"小夫人；女士（義大利文稱呼）", "questo":"這個（義大利文）",
})
for token, meaning in {
    "beautifull":"美麗的（原文 beautiful 的拼字變體）", "doesn":"doesn't 的斷字；不會；不是",
    "febrary":"二月（原文 February 的拼字變體）", "gure":"figure 的斷字；圖形或數字",
    "inputt":"輸入（原文 input 的拼字變體）", "mantains":"維持；保持（原文 maintains 的拼字變體）",
    "powerfull":"強大的（原文 powerful 的拼字變體）", "reapetly":"重複地（原文 repeatedly 的拼字變體）",
    "seperate":"分開；各自的（原文 separate 的拼字變體）", "signi":"significant 的斷字；重要的；顯著的",
    "succesive":"連續的（原文 successive 的拼字變體）", "supose":"假設（原文 suppose 的拼字變體）",
}.items(): entries[token]=meaning
for token in ["brockot","deadstone","decartes","disessa","haluaruti","lamafia","leporello","papert","poplan"]:
    entries[token]="原文中的人名或專有名稱："+token
entries["buet"]="孟加拉工程技術大學（BUET）"
entries["itesm"]="蒙特雷科技大學（ITESM）"
for token in ["d-th","i-th","j-th"]: entries[token]="第 "+token[0]+" 個；指定索引位置"
for token in ["dij","mij"]: entries[token]="矩陣第 i 列、第 j 行的元素或相關變數"
for token in ["abcdefghi","jklmnopqrstuvwxyz"]: entries[token]="範例測資中的字母序列。"
# Include one-letter variables that appear in sample formats.
extra_vocabulary = ROOT / 'scripts' / 'cpe56-extra-vocabulary.json'
if extra_vocabulary.exists():
    entries.update(json.loads(extra_vocabulary.read_text(encoding='utf-8')))
for letter in "abcdefghijklmnopqrstuvwxyz":
    entries.setdefault(letter,"字母 "+letter+"；題目中的變數或代號")
# Resolve inflections used in the actual 49 statements first.
for word in needed:
    if word in entries: continue
    candidates=[]
    if word.endswith("'s"): candidates.append(word[:-2])
    if word.endswith("ies"): candidates.append(word[:-3]+"y")
    if word.endswith("ing"): candidates += [word[:-3],word[:-3]+"e",word[:-4] if len(word)>4 and word[-4]==word[-5] else ""]
    if word.endswith("ed"): candidates += [word[:-2],word[:-1]]
    if word.endswith("es"): candidates += [word[:-2],word[:-1]]
    if word.endswith("s"): candidates.append(word[:-1])
    if word.endswith("ly"): candidates.append(word[:-2])
    lemma=next((base for base in [forms.get(word,""),*candidates] if base in entries),None)
    if lemma: forms[word]=lemma
missing=sorted(word for word in needed if word not in entries and forms.get(word) not in entries)
if missing: raise SystemExit("Missing problem vocabulary: "+", ".join(missing))
data={"version":catalog["version"],"entries":entries,"forms":{k:v for k,v in forms.items() if k not in entries and v in entries},
      "source":"ECDICT (MIT) + CPE programming vocabulary"}
(OUT/"dictionary.js").write_text("window.CPE_DICTIONARY = "+json.dumps(data,ensure_ascii=False,separators=(",",":"))+";\n",encoding="utf-8")
license_dir=OUT/"licenses";license_dir.mkdir(exist_ok=True)
shutil.copyfile(SOURCE/"LICENSE.txt",license_dir/"ECDICT-MIT.txt")
print(json.dumps({"entries":len(entries),"forms":len(data["forms"]),"problem_words":len(needed),"missing":missing,
                  "bytes":(OUT/"dictionary.js").stat().st_size}))

