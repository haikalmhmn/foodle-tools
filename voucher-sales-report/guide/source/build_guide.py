"""Writes guide.html. Print it to A4 PDF with print_guide.js. Change VERSION and CREATED with each new version."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
VERSION, CREATED = '1.0', '28 Dec 2026'
NAME = 'Voucher Sales Report'
BASE = open(os.path.join(HERE, 'base.html'), encoding='utf-8').read()  # styles and icons shared with the other Foodle guides
URL = 'https://haikalmhmn.github.io/foodle-tools/voucher-sales-report/'

def ms(t): return f'<span class="ms">{t}</span>'
def ic(n): return f'<svg class="i"><use href="#{n}"/></svg>'
def foot(n):
    right = f'<a href="#contents">Contents</a> · {n}' if n > 2 else str(n)
    return f'<div class="foot"><span>{NAME} · Staff guide · v{VERSION}</span><span>Prepared by: Haikal (IT &amp; Merchant Support) · Created {CREATED}</span><span>{right}</span></div>'
def page(n, body, attrs=''): return f'<section class="page"{attrs}>\n{body}\n{foot(n)}\n</section>\n'
def head(i, id_, t, m): return f'<h2 id="{id_}"><span class="n">{i}</span>{t}{ms(m)}</h2>'
def shot(img, size, marks, alt):
    """marks: (label, x0, y0, x1, y1, pin x, pin y, style) in picture units; size = picture width, height"""
    w, h = size; o = ''
    for lab, x0, y0, x1, y1, px, py, st in marks:
        o += f'<span class="mark {st}" style="left:{x0/w*100:.2f}%;top:{y0/h*100:.2f}%;width:{(x1-x0)/w*100:.2f}%;height:{(y1-y0)/h*100:.2f}%"></span>'
        o += f'<span class="pin" style="left:{px/w*100:.2f}%;top:{py/h*100:.2f}%">{lab}</span>'
    return f'<div class="shot"><div class="frame"><img src="{img}" alt="{alt}">{o}</div></div>'
def legend(items): return '<ul class="legend">' + ''.join(f'<li><span class="dot">{l}</span><span>{e}{ms(m)}</span></li>' for l, e, m in items) + '</ul>'
def key(items): return f'<div class="keybox"><span class="kt">Key · Petunjuk</span>{legend(items)}</div>'
def keyrow(items, cols=2):
    n = -(-len(items) // cols); parts = [items[i:i+n] for i in range(0, len(items), n)]
    return f'<div class="keybox row"><span class="kt">Key · Petunjuk</span><div class="cols" style="grid-template-columns:repeat({cols},1fr)">' + ''.join(legend(p) for p in parts) + '</div></div>'
def card(n, pic, cap, m): return f'<div class="card"><span class="num">{n}</span>{pic}<p class="cap">{cap}{ms(m)}</p></div>'
def pic(src): return f'<div class="pic light"><img src="{src}" alt=""></div>'
ARROW = f'<div class="arrow">{ic("arrow")}</div>'
def flow(cards): return '<div class="flow three">' + ARROW.join(cards) + '</div>'
def tip(icon, e, m, warn=False): return f'<div class="tip{" warn" if warn else ""}">{ic(icon)}<span>{e} <span class="ms" style="display:block">{m}</span></span></div>'
def fix(icon, t, e, m): return f'<div class="fix"><div class="ib">{ic(icon)}</div><div><h3>{t}</h3><p>{e}{ms(m)}</p></div></div>'
def toc(i, id_, t, d, p): return f'<li><a href="#{id_}"><span class="n">{i}</span><span class="t">{t}<small>{d}</small></span><span class="dots"></span><span class="pg">{p}</span></a></li>'

P = []
P.append(page(1, f'''<div class="cover"><img src="logo.png" alt="Foodle logo" style="height:auto;width:38mm">
  <div><h1>{NAME}</h1><p class="sub">Staff guide: from the Xilnex report to the voucher figures{ms("Panduan staf: daripada laporan Xilnex kepada angka baucar")}</p><span class="tag">For the Foodle Tools Hub, under Marketing</span></div></div>
<h2 style="font-size:15pt">What this guide is about</h2>
<p class="intro">Voucher Sales Report takes the sales file you export from Xilnex and keeps only the Foodle App orders that used a voucher. You get those orders back as an Excel or CSV file, with every item in each order, and a page that shows how many vouchers were redeemed and how much discount was given.
{ms("Voucher Sales Report mengambil fail jualan yang anda eksport dari Xilnex dan menyimpan hanya pesanan Foodle App yang menggunakan baucar. Anda dapat semula pesanan itu dalam fail Excel atau CSV, lengkap dengan setiap item, serta halaman yang menunjukkan bilangan baucar ditebus dan jumlah diskaun.")}</p>
<div class="bubble"><div class="ic">{ic("monitor")}</div><div class="lines"><a class="url" href="{URL}" style="font-size:11pt;color:#00C7B1">haikalmhmn.github.io/foodle-tools/voucher-sales-report</a><span style="font-size:9pt;color:#A3AAB6;font-style:italic">Click to open the tool. No login needed. · Klik untuk buka. Tidak perlu log masuk.</span></div></div>
<ul class="intro-list">
<li>{ic("info")}<span><b>Who it's for:</b> anyone who needs voucher figures, with access to Xilnex reports.{ms("Untuk: sesiapa yang memerlukan angka baucar dan ada akses kepada laporan Xilnex.")}</span></li>
<li>{ic("refresh")}<span><b>Version:</b> guide v{VERSION}. Sales in the tool pictures are made up.{ms(f"Versi: panduan v{VERSION}. Jualan dalam gambar tool ialah contoh rekaan.")}</span></li>
<li>{ic("keyboard")}<span><b>Language:</b> English, with Bahasa Melayu in grey under each step.{ms("Bahasa: Inggeris, dengan Bahasa Melayu (kelabu) di bawah setiap langkah.")}</span></li>
</ul>'''))

P.append(page(2, f'''<h2 style="font-size:20pt">Contents</h2>
<p class="intro" style="font-size:10.5pt;color:var(--soft)">Tap or click a section to jump straight to it. Every page has a <b>Contents</b> link at the bottom to come back here.{ms("Tekan atau klik bahagian untuk terus ke halaman itu. Setiap halaman ada pautan Contents di bawah untuk kembali ke sini.")}</p>
<ul class="toc">
{toc(1,"xilnex","Get the file from Xilnex","Find the report, pick outlet and dates, export · Dapatkan fail dari Xilnex",3)}
{toc(2,"upload","Upload and download","Choose the file, then save as Excel or CSV · Muat naik dan muat turun",4)}
{toc(3,"read","Read the figures","Filters, totals, vouchers, days, outlets and items · Baca angka",5)}
{toc(4,"check","Orders to check","Orders with a voucher but no discount · Pesanan untuk disemak",7)}
{toc(5,"fixes","Quick fixes","What to do when a message appears · Penyelesaian pantas",7)}
</ul>''', ' id="contents"'))

P.append(page(3, f'''{head(1,"xilnex","Get the file from Xilnex","Dapatkan fail dari Xilnex")}
{flow([
 card(1, '<div class="pic text"><span class="menu"><span>Xilnex</span>›<span>Reports</span></span></div>', "Open Reports in Xilnex", "Buka Reports dalam Xilnex"),
 card(2, pic("x-search.jpg"), "Search for <b>voucher</b>", 'Cari "voucher"'),
 card(3, pic("x-report.jpg"), "Click <b>Redeemed Voucher Sales Data</b>", 'Klik "Redeemed Voucher Sales Data"')])}
<div class="shotrow" style="grid-template-columns:84mm 1fr;gap:8mm;align-items:start;padding-left:0">
{shot("x-fields.jpg",(360,410),[(4,75,32,227,63,243,47,""),(5,75,312,350,345,213,302,""),(6,3,371,103,410,118,390,"")],"Xilnex report fields")}
{key([(4,"<b>Store</b>: pick the outlet","Store: pilih outlet"),(5,"<b>From</b> and <b>To</b>: pick the dates","From dan To: pilih tarikh"),(6,"Click <b>QUERY REPORT</b> and wait for the rows to show",'Klik "QUERY REPORT" dan tunggu data keluar'),(7,"<b>Export To</b>: keep it on <b>Xlsx</b>",'Export To: kekalkan "Xlsx"'),(8,"Click <b>EXPORT</b>. The file is saved on your computer",'Klik "EXPORT". Fail disimpan di komputer anda')])}
</div>
{shot("x-export.jpg",(600,105),[(7,54,55,108,89,81,97,""),(8,109,53,172,91,141,97,"")],"Xilnex export line")}
{tip("info","<b>Change only the outlet and dates.</b> Leave the other fields as they are.","Ubah outlet dan tarikh sahaja. Biarkan ruangan lain seperti asal.")}''', ' style="gap:5mm"'))

P.append(page(4, f'''{head(2,"upload","Upload and download","Muat naik dan muat turun")}
<h3 style="font-size:13pt">Upload the Xilnex file{ms("Muat naik fail Xilnex")}</h3>
{shot("t-start.jpg",(1000,330),[(1,442,180,558,226,585,203,""),(2,872,22,993,72,856,47,"")],"Voucher Sales Report start page")}
{keyrow([(1,"Click <b>Choose file</b> and pick the file you exported, or drop it on the page",'Klik "Choose file" dan pilih fail tadi, atau seret fail ke halaman'),(2,"<b>How to use</b> opens this guide",'"How to use" membuka panduan ini')])}
<h3 style="font-size:13pt;margin-top:3mm">Save the result{ms("Simpan hasil")}</h3>
{shot("t-result.jpg",(1000,120),[(3,685,38,831,86,758,34,""),(4,834,38,975,86,905,34,"")],"Result with the download buttons")}
{keyrow([(3,"<b>Download Excel</b>: same columns and look as the Xilnex file",'"Download Excel": lajur dan rupa sama seperti fail Xilnex'),(4,"<b>Download CSV</b>: the same rows as plain text, for other systems",'"Download CSV": data yang sama untuk sistem lain')])}
<div class="tips" style="grid-template-columns:1fr 1fr">
{tip("monitor","<b>The file stays on your computer.</b> Nothing is saved on the page, so download before you close it.","Fail kekal di komputer anda. Halaman tidak menyimpan data, jadi muat turun sebelum tutup.")}
{tip("refresh","Click <b>Use another file</b> to start again with a new file.",'Klik "Use another file" untuk guna fail baharu.')}
</div>'''))

P.append(page(5, f'''{head(3,"read","Read the figures","Baca angka")}
{shot("t-top.jpg",(1000,650),[("A",6,119,776,190,792,157,"dash"),("B",10,220,989,376,998,298,"dash"),("C",10,384,989,649,998,516,"dash")],"Filters, totals and voucher table")}
{keyrow([("A","<b>Filters</b>: dates, voucher and outlet. They change the figures <b>and</b> the download","Tapisan: tarikh, baucar dan outlet. Angka dan fail muat turun turut berubah"),("B","<b>Totals</b> for the orders shown","Jumlah bagi pesanan yang dipaparkan"),("C","<b>By voucher</b>: times redeemed, discount and what customers paid for each one","Mengikut baucar: kali ditebus, diskaun dan bayaran pelanggan")],3)}
<h3 style="font-size:13pt">What the totals mean{ms("Maksud jumlah")}</h3>
<div class="fixes">
{fix("info","Discount given","All discount on orders with a voucher.","Semua diskaun pada pesanan yang ada baucar.").replace('class="fix"','class="fix good"')}
{fix("info","Price before discount and tax","The menu price of the items in those orders.","Harga menu bagi item dalam pesanan itu.").replace('class="fix"','class="fix good"')}
{fix("info","Customers paid, with tax","What customers paid after the discount.","Bayaran pelanggan selepas diskaun, termasuk cukai.").replace('class="fix"','class="fix good"')}
{fix("info","App orders that used a voucher","Voucher orders out of all Foodle App orders in the file.","Pesanan baucar berbanding semua pesanan Foodle App dalam fail.").replace('class="fix"','class="fix good"')}
</div>'''))

P.append(page(6, f'''<h2 style="font-size:15pt">Days, outlets and items{ms("Hari, outlet dan item")}</h2>
{shot("t-more.jpg",(1000,890),[("D",10,8,989,306,998,157,"dash"),("E",10,314,989,542,998,428,"dash"),("F",10,549,989,883,998,716,"dash")],"Chart by day, outlet table and items")}
{keyrow([("D","<b>Redeemed by day</b>: point at a bar to see its figures. Files longer than two months show by month","Ditebus mengikut hari: halakan pada bar untuk lihat angka. Fail melebihi dua bulan ditunjukkan mengikut bulan"),("E","<b>By outlet</b>: compare outlets","Mengikut outlet: bandingkan outlet"),("F","<b>Items bought most</b> with each voucher. Pick one voucher in the filter to see its top 10","Item paling banyak dibeli dengan setiap baucar. Pilih satu baucar dalam tapisan untuk lihat 10 teratas")],3)}'''))

P.append(page(7, f'''{head(4,"check","Orders to check","Pesanan untuk disemak")}
<p class="intro" style="font-size:10.5pt">These orders have a voucher on them but the discount is RM0. There can be a good reason, so look before you report a problem.{ms("Pesanan ini ada baucar tetapi diskaunnya RM0. Mungkin ada sebabnya, jadi semak dahulu sebelum melaporkan masalah.")}</p>
{shot("t-check.jpg",(1000,275),[(1,20,90,130,270,150,180,"")],"Orders with a voucher but no discount")}
{key([(1,"Search this <b>Sales No</b> in Xilnex and open the order",'Cari "Sales No" ini dalam Xilnex dan buka pesanan')])}
{tip("info","Still not clear? Send the Sales No to <b>IT &amp; Merchant Support</b>.","Masih tidak jelas? Hantar Sales No kepada IT &amp; Merchant Support.")}
{head(5,"fixes","Quick fixes","Penyelesaian pantas")}
<div class="fixes">
{fix("x","“This is not an Excel .xlsx file”","In Xilnex, set <b>Export To</b> to <b>Xlsx</b> and export again.",'Di Xilnex, tetapkan "Export To" kepada "Xlsx" dan eksport semula.')}
{fix("window","“This file is missing a column”","Export <b>Redeemed Voucher Sales Data</b>, not another voucher report.",'Eksport "Redeemed Voucher Sales Data", bukan laporan baucar lain.')}
{fix("info","“No Foodle App orders in this file”","Check the outlet and dates you picked in Xilnex.","Semak outlet dan tarikh yang dipilih di Xilnex.")}
{fix("refresh","Figures look too low","Click <b>Clear filters</b> on the page.",'Angka terlalu rendah: klik "Clear filters".')}
</div>
<h3 style="font-size:13pt">Quick reference{ms("Rujukan pantas")}</h3>
<div class="quick">
<div class="q"><span>Xilnex</span><b>Search voucher</b></div><div class="q"><span>Pick <span class="ms">· Pilih</span></span><b>Outlet + dates</b></div><div class="q"><span>Click <span class="ms">· Klik</span></span><b>Query → Export</b></div><div class="q"><span>Tool</span><b>Choose file → Download</b></div>
</div>''', ' style="gap:4mm"'))

html = BASE.replace('{{TITLE}}', f'{NAME} Staff Guide v{VERSION}').replace('{{PAGES}}', ''.join(P))
open(os.path.join(HERE, 'guide.html'), 'w', encoding='utf-8').write(html)
