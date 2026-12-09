"""Independent arithmetic/calendar oracles and boundary cases for the new catalog."""
import calendar
from datetime import date, timedelta
import itertools
import math


def cases():
    result={}
    def add(pid,inp,out):result[pid]={'input':inp,'output':out,'source':'boundary regression'}
    dates=[(date(1900,2,28),1),(date(2000,2,28),1),(date(2000,2,28),2),(date(2099,12,31),366),(date(1984,12,30),2),(date(2999,12,31),9999)]
    render=lambda d:f'{d.year}-{calendar.month_name[d.month]}-{d.day:02}'
    add(11356,str(len(dates))+'\n'+''.join(render(d)+'\n'+str(k)+'\n' for d,k in dates),''.join(f'Case {i}: {render(d+timedelta(days=k))}\n' for i,(d,k) in enumerate(dates,1)))
    add(1586,'4\nH2O\nC6H12O6\nN2\nCH3COOH\n','18.016\n180.156\n28.020\n60.052\n')
    add(392,'0 0 0 0 0 0 0 0 0\n0 0 0 0 0 0 -1 0 3\n1 -1 0 0 0 0 0 -1 -1\n','0\n-x^2 + 3\nx^8 - x^7 - x - 1\n')
    add(11743,'3\n0000 0000 0000 0000\n4111 1111 1111 1111\n4111 1111 1111 1112\n','Valid\nValid\nInvalid\n')
    add(11219,'4\n01/01/2020\n02/01/2000\n01/01/2020\n01/01/2021\n01/01/2020\n01/01/1890\n01/01/2020\n01/01/1889\n','Case #1: 19\nCase #2: Invalid birth date\nCase #3: 130\nCase #4: Check birth date\n')
    pal=[]
    for minute in range(1440):
        h,m=divmod(minute,60); digits=(f'{h:02}{m:02}').lstrip('0') or '0'
        if digits==digits[::-1]:pal.append(minute)
    expected=[]
    for minute in range(1440):
        nxt=next((x for x in pal if x>minute),pal[0]);h,m=divmod(nxt,60);expected.append(f'{h:02}:{m:02}\n')
    add(11309,'1440\n'+''.join(f'{v//60:02}:{v%60:02}\n' for v in range(1440)),''.join(expected))
    add(13178,'63\n'+''.join(str(i)+'\n' for i in range(1,61))+'1000000000\n999999999\n999999998\n',''.join('YES\n' if int(''.join(map(str,range(1,i+1))))%3==0 else 'NO\n' for i in range(1,61))+'NO\nYES\nYES\n')
    representation={}
    for bits in itertools.product('01',repeat=8):
        value=sum(int(b)*(-2)**i for i,b in enumerate(reversed(bits)))
        representation[value]=''.join(bits).lstrip('0') or '0'
    add(11121,'81\n'+''.join(str(n)+'\n' for n in range(-40,41)),''.join(f'Case #{i}: {representation[n]}\n' for i,n in enumerate(range(-40,41),1)))
    add(530,'4 2\n33 16\n65535 2\n2000000000 1\n2000000000 0\n0 0\n',''.join(str(math.comb(n,k))+'\n' for n,k in [(4,2),(33,16),(65535,2),(2000000000,1),(2000000000,0)]))
    pairs=[(n,k) for n in range(1,101) for k in [1,2,5,20,100]]
    add(10943,''.join(f'{n} {k}\n' for n,k in pairs)+'0 0\n',''.join(str(math.comb(n+k-1,k-1)%1000000)+'\n' for n,k in pairs))
    add(10161,'1\n2\n3\n4\n5\n6\n7\n8\n9\n0\n','1 1\n1 2\n2 2\n2 1\n3 1\n3 2\n3 3\n2 3\n1 3\n')
    inputs=[];outputs=[]
    for size in [1,3,5,7]:
        r=c=size//2+1;position=1;coords={1:(r,c)};length=1;direction=0
        while position<size*size:
            for repeat in range(2):
                dr,dc=[(1,0),(0,-1),(-1,0),(0,1)][direction%4]
                for _ in range(length):
                    if position>=size*size:break
                    r+=dr;c+=dc;position+=1;coords[position]=(r,c)
                direction+=1
            length+=1
        for p,(r,c) in coords.items():inputs.append(f'{size} {p}\n');outputs.append(f'Line = {r}, column = {c}.\n')
    add(10920,''.join(inputs)+'0 0\n',''.join(outputs))
    sequences=[];answers=[]
    for n in range(3,7):
        for permutation in itertools.permutations(range(n)):
            valid=all(permutation[i]+permutation[k]!=2*permutation[j] for i,j,k in itertools.combinations(range(n),3))
            sequences.append(str(n)+': '+' '.join(map(str,permutation))+'\n');answers.append('yes\n' if valid else 'no\n')
    add(10730,''.join(sequences)+'0\n',''.join(answers))
    add(673,'5\n\n([])\n([)]\n(\n[]\n','Yes\nYes\nNo\nNo\nYes\n')
    add(10935,'1\n2\n4\n0\n','Discarded cards:\nRemaining card: 1\nDiscarded cards: 1\nRemaining card: 2\nDiscarded cards: 1, 3, 2\nRemaining card: 4\n')
    add(496,'\n\n\n1\n1\n\n-1 0\n0 1\n','A equals B\nA is a proper subset of B\nB is a proper subset of A\nI\'m confused!\n')
    add(13190,'1\n3 8\nfirst 2\nsecond 2\nthird 3\n','2 first\n2 second\n3 third\n4 first\n4 second\n6 first\n6 second\n6 third\n')
    add(11352,'2\n3 3\nZZ.\n...\nAB.\n1 3\nAZB\n','Minimal possible length of a trip is 1\nKing Peter, you can\'t go now!\n')
    return result
