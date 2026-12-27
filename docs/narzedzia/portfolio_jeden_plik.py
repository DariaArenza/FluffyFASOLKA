# portfolio_jeden_plik.py — składa portfolio/ w jeden plik HTML (obrazki i czcionki w środku), do podglądu albo wysłania.
# Uruchomienie: python3 docs/narzedzia/portfolio_jeden_plik.py wynik.html   (przyciski „Zagraj” znikają, bo gry nie ma w pliku)
import base64, glob, json, os, re, sys
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../portfolio/")
b = lambda f, m: "data:%s;base64,%s" % (m, base64.b64encode(open(f, "rb").read()).decode())
s = open(P + "index.html", encoding="utf8").read()
obr = {os.path.basename(f)[:-5]: b(f, "image/webp") for f in glob.glob(P + "grafiki/*.webp")}
s = re.sub(r"url\((font/[\w-]+\.woff2)\)", lambda m: "url(" + b(P + m[1], "font/woff2") + ")", s)
s = re.sub(r'<link rel="icon"[^>]*>', "", s)
s = re.sub(r'\s*<a class="graj".*?</a>', "", s)
s = s.replace("margin-left:20px;vertical-align", "vertical-align")
s = s.replace('src="grafiki/mapa_laka.webp"', 'id="tytulowa" src="%s"' % obr["mapa_laka"])
s = re.sub(r'<script src="(\w+\.js)"></script>', lambda m: "<script>" + open(P + m[1], encoding="utf8").read() + "</script>", s)
s = s.replace('G = (n) => "grafiki/" + n + ".webp"', "OBR = " + json.dumps(obr) + ", G = (n) => OBR[n]")
s = s.replace("</title>", '</title>\n<meta name="claude:search" content="Portfolio dwóch gier o białej myszce: Fasolka i Little Bean Defense. Zakładki gier, galerie krain, map, stworów, wież według żywiołów, skórek i czapek z powiększaniem po dotknięciu. Pastelowa, ilustrowana strona.">', 1)
open(sys.argv[1], "w", encoding="utf8").write(s)
print(len(s) // 1024, "KB")
