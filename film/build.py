import sys,os,json,subprocess,shutil,re
K='/home/claude/vv/kit/만드는법_모든방';sys.path.insert(0,K);import 만들기 as m
from multiprocessing import Pool
V='/home/claude/vv';O=V+'/out/w'
L=['음식이 나오기 전, 기다리는 시간을 즐겁게 바꿔 보세요.','테이블 위 큐알을, 찰칵!','청룡열차가 쏟아져 내려옵니다.','바이킹은 구름 위까지!','통나무배는 폭포 아래로 풍덩!','산길 자전거는 하늘에서 빙글!','널뛰기는 높이, 더 높이!','온 가족이 함께 웃습니다.','놀이를 마치면, 사장님이 준비한 선물을 드리고,','그날의 추억은 이야기방에 남습니다.','카페에서도,','가족이 모이는 펜션에서도,','모두가 즐기는 행사장에서도,','어르신 모임에서도 좋습니다.','다시 찾는 우리 가게. 사랑흐름, 그때 그 놀이.']
MIN=[0,3.2,3.6,3.5,3.6,3.7,3.3,2.8,0,0,2.3,2.4,2.4,2.6,0]
def seg(a):
    i,t0,n0,n1,d=a
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':1080,'height':1920});g.goto('file://'+V+'/page2.html');g.evaluate('load()')
        for n in range(n0,n1):
            g.evaluate('([k,t,d])=>draw2(k,t,d)',[i,n/24-t0,d]);g.locator('#c').screenshot(path=f'{O}/fr/{n:04d}.jpg',type='jpeg',quality=93)
        b.close()
if __name__=='__main__':
    if not os.path.exists(O+'/D.json'):
        e=os.dup(2);D=m.voice({'장면':[{'말':x} for x in L],'목소리':3},O);os.dup2(e,2);json.dump(D,open(O+'/D.json','w'))
    D=json.load(open(O+'/D.json'));SC=[max(a,round((d+.62)*24)/24) for a,d in zip(MIN,D)];SC=[round(s*24)/24 for s in SC];T0=[];t=.5
    for s in SC:T0.append(t);t+=s
    T=t+.9;print('길이',round(T,1),[round(s,1) for s in SC]);json.dump([T0,SC,T],open(O+'/T.json','w'))
    if len(sys.argv)>1 and sys.argv[1]=='재기':sys.exit()
    J=[];only=[int(v) for v in sys.argv[2:]]
    for i,(a,s) in enumerate(zip(T0,SC)):J.append((i,a,round(a*24),round((a+s)*24) if i<len(SC)-1 else round(T*24),s))
    J.append((len(SC)-1,-1,0,round(.5*24),3))
    J=[j for j in J if not only or j[0] in only]
    with Pool(4) as q:q.map(seg,J,1)
    m.music({'음악':3},O,[a-.12 for a in T0],T)
    import numpy as np,soundfile as sf
    x,r=sf.read(O+'/m.wav');rng=np.random.default_rng(1)   # 놀이가 바뀔 때 가벼운 바람 소리
    for i in range(2,8):
        n=int(.45*r);w=rng.normal(size=n);f=np.fft.rfft(w);h=np.fft.rfftfreq(n,1/r);w=np.fft.irfft(f*((h>500)&(h<3500)),n);w=w/abs(w).max()*np.sin(np.linspace(0,np.pi,n))**2*.05;k=int((T0[i]-.2)*r);x[k:k+n]+=w[:,None]
    sf.write(O+'/m.wav',x,r);out=V+'/out/사랑흐름-그때그놀이-다시찾는우리가게-견본.mp4';kb=int(min(1500,3.6*8*1048576/1000/T-100))
    I=['-framerate','24','-i',O+'/fr/%04d.jpg'];X=['-vf','scale=720:1280:flags=lanczos','-c:v','libx264','-preset','slow','-b:v',f'{kb}k','-maxrate',f'{kb*2}k','-bufsize',f'{kb*3}k','-pix_fmt','yuv420p','-passlogfile',O+'/pl']
    m.run('ffmpeg','-y',*I,*X,'-pass','1','-an','-f','null','-');A=['-af','loudnorm=I=-19:TP=-2','-ar','44100','-c:a','aac','-b:a','96k','-shortest','-movflags','+faststart']
    m.run('ffmpeg','-y',*I,'-i',O+'/m.wav',*X,'-pass','2',*A,out)
    m.run('ffmpeg','-y',*I,'-i',O+'/m.wav','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p',*A,V+'/out/사랑흐름-그때그놀이-다시찾는우리가게-선명-견본.mp4')
    for f in os.listdir(V+'/out'):
        if f.endswith('mp4'):print(f,round(os.path.getsize(V+'/out/'+f)/1048576,2),'MB')
