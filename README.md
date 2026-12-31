# 3번 놀이창 시험 도구 (2026-12-31)
가짜 놀이 서버와 화면 시험. 실제 서버에는 아무것도 안 씀. 이 가지는 본판에 합치지 않음.
1. 내려받은 w 폴더를 /home/claude/w 에 둠. 화면 저장소는 /home/claude/lw(loveflow-work), 서버 저장소는 /home/claude/loveflow-server
2. `mkdir -p /home/claude/w/shop/out` · 시험 앞마다 `bash /home/claude/w/shop/up.sh` (화면 서버 8811 과 가짜 놀이 서버 8822)
3. 옛 서버와 견줄 때: `git -C /home/claude/loveflow-server show bd4bcf95:nori/Code.gs > /home/claude/w/shop/old.gs` 뒤 srv_old.js
- t1.py 선물 길 27 · t2.py new 쿠폰과 장부 13 · pin.py 번호 막기 10 · all.py 대표 번호 한도 6 · door.py 서버 뒷문 · gr.py 포도송이 · smp.py 견본 선물 · rvd.py 견본 리뷰 · guide.py 사용법 그림 · final.py 놀이 62
- 다시 짓기: `bash /home/claude/w/rebuild.sh`

## 빨간 이름 훑기 (2027-01-01 · 지적 125 · 222)
`NODE_PATH=$(npm root -g) node w/name/turn.js <저장소 폴더> <놀이마다 초> [놀이 이름들]` · 놀이 예순둘을 눌러 가며 상대 이름이 빨강이면 적음(그림 글씨까지). 놀이를 고친 번호마다 검수를 부탁하기 앞에 돌림
