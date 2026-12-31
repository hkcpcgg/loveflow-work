set -e
R=/home/claude/lw; B=/home/claude/w/b1; rm -rf $B; mkdir -p $B/loveflow; cp -r $R/nori/src/* $B/; cp -r $R/nori $B/loveflow/nori; cd $B
python3 mkall.py >/home/claude/w/mkall.log 2>&1; python3 mknori.py; test -s loveflow/nori/index.html; python3 mkc2.py loveflow/nori/index.html in | tail -1; cp loveflow/nori/index.html $R/nori/index.html
