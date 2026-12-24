"""Sinh letters.json va words.json tu bang noi dung trong overview.md."""
import json, colorsys, unicodedata, re, os
W = """ao|Áo|T-shirt;ao-ca|Ao cá|;anh|Ảnh|Framed picture;anh-trai|Anh trai|Boy
ang-ten|Ăng-ten|Satellite antenna;an-com|Ăn cơm|Cooked rice;ran|Rắn|Snake;khan|Khăn|
am-tra|Ấm trà|Teapot;am-nhac|Âm nhạc|Musical notes;cay|Cây|Deciduous tree;can|Cân|Balance scale
bo-1|Bò|Cow;bong|Bóng|Soccer ball;banh|Bánh|Birthday cake;buom|Bướm|Butterfly
ca|Cá|Tropical fish;cua|Cua|Crab;cam|Cam|Tangerine;co-1|Cờ|Triangular flag
de-1|Dê|Goat;dua-1|Dừa|Coconut;dua-2|Dứa|Pineapple;dep|Dép|Thong sandal
den|Đèn|Light bulb;du-du|Đu đủ|;dan|Đàn|Guitar;dong-ho|Đồng hồ|Alarm clock
em-be|Em bé|Baby;en|Én|;xe|Xe|Motor scooter;kem|Kem|Soft ice cream
ech|Ếch|Frog;be|Bê|Cow face;de-2|Dế|Cricket;ghe|Ghế|Chair
ga|Gà|Rooster;gau|Gấu|Bear;goi|Gối|;guong|Gương|Mirror
hoa|Hoa|Sunflower;ho-1|Hổ|Tiger;hop-qua|Hộp quà|Wrapped gift;ho-2|Hồ|
bi|Bi|;vit|Vịt|Duck;tim|Tim|Red heart;chim|Chim|Bird
keo-1|Kéo|Scissors;keo-2|Kẹo|Candy;kem;kien|Kiến|Ant
la|Lá|Leaf fluttering in wind;le|Lê|Pear;luoc|Lược|Hair pick;leu|Lều|Tent
meo|Mèo|Cat;mu|Mũ|Billed cap;me|Mẹ|Woman;may-bay|Máy bay|Airplane
no|Nơ|Ribbon;nam|Nấm|Mushroom;nen|Nến|Candle;non|Nón|
ong|Ong|Honeybee;tho|Thỏ|Rabbit;co-2|Cỏ|;nho|Nho|Grapes
o-to|Ô tô|Automobile;oc-sen|Ốc sên|Snail;o-khoa|Ổ khóa|Locked;ong-hut|Ống hút|Cup with straw
ot|Ớt|Hot pepper;bo-2|Bơ|Avocado;no;co-1
pin|Pin|Battery;pi-a-no|Pi-a-nô|Musical keyboard;cap|Cặp|Backpack;dep
quat|Quạt|Folding hand fan;quan|Quần|Jeans;qua|Quà|Wrapped gift;quyt|Quýt|
rua|Rùa|Turtle;ran;rang|Răng|Tooth;ro|Rổ|Basket
sao|Sao|Star;sua|Sữa|Glass of milk;sach|Sách|Books;soc|Sóc|Chipmunk
tom|Tôm|Shrimp;tao|Táo|Red apple;tai|Tai|Ear;tu|Tủ|
ung|Ủng|Womans boot;mu;tu;du-du
su-tu|Sư tử|Lion;thu|Thư|Envelope;trung|Trứng|Egg;mut|Mứt|
voi|Voi|Elephant;vit;vi|Ví|Purse;vay|Váy|Dress
xe-dap|Xe đạp|Bicycle;xoai|Xoài|Mango;xo|Xô|Bucket;xuc-xich|Xúc xích|Hot dog
y-ta|Y tá|Woman health worker;yem|Yếm|;chim-yen|Chim yến|;yen-ngua|Yên ngựa|"""
CH = "a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y".split()
ID = {'ă':'aw','â':'aa','đ':'dd','ê':'ee','ô':'oo','ơ':'ow','ư':'uw'}
SOUND = "a á ớ bờ cờ dờ đờ e ê gờ hờ i ca lờ mờ nờ o ô ơ pờ quờ rờ sờ tờ u ư vờ xờ|i dài"
SOUND = SOUND.split('|')[0].split() + [SOUND.split('|')[1]]
LESSONS = ["a aw aa","b c","d dd","e ee","g h","i k","l m","n o","oo ow","p q","r s","t u","uw v","x y"]
words, letters = {}, []
for c, s, row in zip(CH, SOUND, W.split('\n'), strict=True):
    ws = []
    for item in row.split(';'):
        p = item.split('|'); ws.append(p[0])
        if len(p) > 1:
            assert p[0] not in words, p[0]
            words[p[0]] = {'text': p[1], **({'fluent': p[2]} if p[2] else {})}
    assert len(ws) == 4
    letters.append({'id': ID.get(c, c), 'lower': c, 'upper': c.upper(), 'sound': s, 'color': '', 'words': ws})

# Hai chu cung bai lech nhau it nhat 1/3 vong mau. Chu tim dam #3A2A55 tren nen mau dat >= 4,5:1.
def lum(h):
    v = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]
    v = [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in v]
    return .2126*v[0]+.7152*v[1]+.0722*v[2]
def contrast(a, b):
    a, b = sorted((lum(a), lum(b)), reverse=True); return (a+.05)/(b+.05)
by = {l['id']: l for l in letters}
for i, les in enumerate(LESSONS):
    ids = les.split()
    for k, x in enumerate(ids):
        h = (i*0.137 + k*(1/3 if len(ids) == 3 else .42)) % 1
        L = .56
        while True:
            r, g, b = colorsys.hls_to_rgb(h, L, .5 if .18 < h < .47 else .78)
            c = '#%02X%02X%02X' % tuple(round(v*255) for v in (r, g, b))
            if contrast(c, '#3A2A55') >= 4.5: break
            L += .01
        by[x]['color'] = c
by['l']['color'] = '#43B05C'; by['m']['color'] = '#FF9F1C'

def base(s):  # bo dau thanh, giu mu/rau/trang
    d = unicodedata.normalize('NFD', s.lower())
    return unicodedata.normalize('NFC', ''.join(x for x in d if x not in '\u0300\u0301\u0303\u0309\u0323'))
lessons = []
for les in LESSONS:
    ids = les.split(); chars = {x: by[x]['lower'] for x in ids}; n = 2 if len(ids) == 3 else 3
    train = {}
    for x in ids:
        ok = [w for w in by[x]['words'] + (['bo-1'] if x == 'o' else [])
              if [y for y in ids if chars[y] in base(words[w]['text'])] == [x]]
        assert len(ok) >= n, (x, ok)
        train[x] = ok
    lessons.append({'id': '-'.join(ids), 'letters': ids, 'train': train})
os.makedirs('src/data', exist_ok=True)
json.dump({'letters': letters, 'lessons': lessons}, open('src/data/letters.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
json.dump(words, open('src/data/words.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(len(letters), len(words), sum('fluent' not in w for w in words.values()))
