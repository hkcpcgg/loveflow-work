# 시험 앞에 부르기: 화면 서버(8811)가 꺼졌으면 켜고, 가짜 놀이 서버를 새로 띄움
curl -s -o /dev/null localhost:8811/nori/ || (cd /home/claude/lw && setsid python3 -m http.server 8811 >/dev/null 2>&1 &)
pkill -f "node srv"; sleep .4; (cd /home/claude/w/shop && setsid node srv.js > srv.log 2>&1 &); sleep 1.3
