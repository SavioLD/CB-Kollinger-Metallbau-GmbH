import sys,glob
from PIL import Image
fmt=sys.argv[1]; cols=int(sys.argv[2]); scale=float(sys.argv[3])
files=sorted(glob.glob(f'out/*-{fmt}-*.png'))
ims=[Image.open(f) for f in files]
w,h=ims[0].size; tw,th=int(w*scale),int(h*scale); g=12
rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*tw+(cols+1)*g, rows*th+(rows+1)*g),'white')
for i,im in enumerate(ims):
    r,c=divmod(i,cols); S.paste(im.convert('RGB').resize((tw,th),Image.LANCZOS),(g+c*(tw+g),g+r*(th+g)))
S.save(f'sheet-{fmt}.jpg',quality=88); print(files)
