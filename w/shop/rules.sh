P(){ curl -s -d "$2" http://localhost:8822$1; echo; }
P /props '{"NORI_SHEET_ID":"x"}' >/dev/null
A=$(P /new '{"s":"햇살식당","p1":"식혜 한 잔","p0":"뻥튀기 한 봉","cond":"a"}'); echo "$A"
P /new '{"s":"두번째집","p1":"떡","p0":"차","cond":"a"}'
P /new '{}'
STF=$(echo "$A"|python3 -c "import json,sys;print(json.load(sys.stdin)['staff'])"); echo "$STF" > staff.txt; echo "$A">a.json
P / '{"fn":"info","c":"101"}'; P / '{"fn":"info","c":"103"}'; P / '{"fn":"info","c":"777"}'
echo "선물 한 건"; P / '{"fn":"put","c":"101","args":[{"id":"r1767150000001","t":1,"name":"가","seat":"3","gname":"투호","win":true,"dev":"dabcdef123","code":"AAAA"}]}'
echo "같은 휴대폰, 다른 가게:"; P / '{"fn":"put","c":"102","args":[{"id":"r1767150000002","t":1,"name":"가","seat":"3","gname":"투호","win":true,"dev":"dabcdef123","code":"AAAA"}]}'
echo "없는 가게:"; P / '{"fn":"put","c":"777","args":[{"id":"r1767150000003","t":1,"name":"가","dev":"dabcdef999"}]}'
echo "선물 안 정한 가게:"; P / '{"fn":"put","c":"103","args":[{"id":"r1767150000004","t":1,"name":"나","gname":"투호","win":true,"prize":"선물 2","dev":"dabcdef998"}]}'
echo "대표처럼 꾸민 기록(이김이라고 우김, 기기 번호 바꿔 3번):"; for i in 5 6 7; do P / "{\"fn\":\"put\",\"c\":\"101\",\"args\":[{\"id\":\"r176715000000$i\",\"t\":1,\"name\":\"다\",\"gname\":\"투호\",\"win\":true,\"dev\":\"dfake00$i\"}]}"; done
echo "서버에 안 닿은 쿠폰에 맞는 번호:"; P / "{\"fn\":\"give\",\"c\":\"101\",\"args\":[\"r1767150009999\",\"$STF\"]}"
echo "틀린 번호 10번 뒤 맞는 번호:"; for i in $(seq 1 10); do P / '{"fn":"give","c":"101","args":["r1767150000001","0000"]}' >/dev/null; done; P / "{\"fn\":\"give\",\"c\":\"101\",\"args\":[\"r1767150000001\",\"$STF\"]}"
echo "다음날:"; P /days '{"d":1}'; P / '{"fn":"put","c":"101","args":[{"id":"r1767150000008","t":1,"name":"가","gname":"투호","win":true,"dev":"dabcdef123"}]}'
echo "두 달 뒤 묵은 쿠폰 전달:"; P /days '{"d":60}'; P / "{\"fn\":\"give\",\"c\":\"101\",\"args\":[\"r1767150000001\",\"$STF\"]}"
P /days '{"d":0}'
