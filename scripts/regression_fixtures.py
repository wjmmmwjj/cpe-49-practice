import calendar, datetime, math, random
def cases():
    rng=random.Random(49)
    out={}
    def add(pid, inp, expected): out[str(pid)]={"input":inp,"output":expected,"source":"regression"}
    nums=[1,10,265,111,1234,9999]+[rng.randint(1,9999) for _ in range(150)]
    add(10019,str(len(nums))+"\n"+"\n".join(map(str,nums))+"\n","".join(f"{n.bit_count()} {int(str(n),16).bit_count()}\n" for n in nums))
    groups=[[10,10],[1,2,4,8],[0],[0,10],[-1,0,1]]+[[rng.randrange(20) for _ in range(rng.randint(1,12))] for _ in range(60)]
    expected=""
    for a in groups:
        sums={x:sum(abs(v-x) for v in a) for x in range(min(a),max(a)+1)}
        best=min(sums.values()); valid=[x for x in sums if sums[x]==best]
        expected+=f"{min(valid)} {sum(v in valid for v in a)} {len(valid)}\n"
    add(10057,"".join(str(len(a))+"\n"+" ".join(map(str,a))+"\n" for a in groups),expected)
    lines=["AAABBC","122333"," a a!"," Z ","xyz",""]
    expected=[]
    for line in lines:
        counts={ord(c):line.count(c) for c in set(line)}
        expected.append("".join(f"{c} {counts[c]}\n" for c in sorted(counts,key=lambda c:(counts[c],-c))))
    add(10062,"\n".join(lines)+"\n","\n".join(expected))
    hotel=[(1,1),(1,2),(1,3),(1,999999999999999),(10000,999999999999999),(10000,1)]+[(rng.randint(1,10000),rng.randint(1,10**15-1)) for _ in range(80)]
    expected=""
    for s,d in hotel:
        n=(math.isqrt(8*d+4*s*(s-1)+1)-1)//2
        while (n-s+1)*(s+n)//2<d:n+=1
        expected+=str(n)+"\n"
    add(10170,"".join(f"{s} {d}\n" for s,d in hotel),expected)
    signs=["+10","-10","0","+A","-z","3","5"]
    digits="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    expected=[]
    for value in signs:
        numbers=[digits.index(c) for c in value if c in digits]
        base=next((b for b in range(max(2,max(numbers)+1),63) if sum(numbers)%(b-1)==0),None)
        expected.append(str(base) if base else "such number is impossible!")
    add(10093,"\n".join(signs)+"\n","\n".join(expected)+"\n")
    add(10409,"1\neast\n1\nwest\n1\nnorth\n1\nsouth\n4\nnorth\nnorth\nnorth\nnorth\n2\neast\nwest\n0\n","3\n4\n5\n2\n1\n1\n")
    finger={"c":[2,3,4,7,8,9,10],"d":[2,3,4,7,8,9],"e":[2,3,4,7,8],"f":[2,3,4,7],"g":[2,3,4],"a":[2,3],"b":[2],"C":[3],"D":[1,2,3,4,7,8,9],"E":[1,2,3,4,7,8],"F":[1,2,3,4,7],"G":[1,2,3,4],"A":[1,2,3],"B":[1,2]}
    songs=["","B","A","BBB","BAAB"]+list(finger)
    expected=""
    for song in songs:
        old=set(); counts=[0]*10
        for note in song:
            now=set(finger[note])
            for f in now-old:counts[f-1]+=1
            old=now
        expected+=" ".join(map(str,counts))+"\n"
    add(10415,str(len(songs))+"\n"+"\n".join(songs)+"\n",expected)
    pairs=[(0,0),(1,0),(0,1),(1,1),(1,2),(125,5),(30,3),(81,3),(2,2),(8,2)]
    expected=""
    for n,m in pairs:
        seq=[]; x=n
        if n>=2 and m>=2:
            while x>1 and x%m==0: seq.append(x); x//=m
            if x==1:seq.append(1)
        expected+=(" ".join(map(str,seq)) if seq and seq[-1]==1 else "Boring!")+"\n"
    add(10190,"".join(f"{n} {m}\n" for n,m in pairs),expected)
    values=[-2147483648,2147483647,-5,-4,-3,-2,-1,0,1,2,3,4,5]
    for _ in range(15):values.append(rng.randint(-10000,10000))
    def mod(x,m):return x%m if x>=0 else -((-x)%m)
    ordered=sorted(values,key=lambda n:(mod(n,3),0 if n%2 else 1,-n if n%2 else n))
    add(11321,f"{len(values)} 3\n"+"\n".join(map(str,values))+"\n0 0\n",f"{len(values)} 3\n"+"\n".join(map(str,ordered))+"\n0 0\n")
    dates=[datetime.date(2011,m,d) for m in range(1,13) for d in range(1,calendar.monthrange(2011,m)[1]+1)]
    add(12019,str(len(dates))+"\n"+"".join(f"{d.month} {d.day}\n" for d in dates),"".join(d.strftime("%A")+"\n" for d in dates))
    add(10038,"1 42\n2 -2147483648 2147483647\n4 1 4 2 3\n4 1 4 2 2\n","Jolly\nNot jolly\nJolly\nNot jolly\n")
    add(10222,"k[r dyt I[o\n","how are you\n")
    add(11349,"4\nN = 1\n0\nN = 1\n-1\nN = 2\n1 2\n2 1\nN = 2\n1 2\n3 1\n","Test #1: Symmetric.\nTest #2: Non-symmetric.\nTest #3: Symmetric.\nTest #4: Non-symmetric.\n")
    add(10056,"5\n1 0 1\n1 1 1\n2 1 2\n2 0.00000000000000000001 1\n2 0.00000000000000000001 2\n","0.0000\n1.0000\n0.0000\n0.5000\n0.5000\n")
    return out

