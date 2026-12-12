"""Banderín «FELIZ CUMPLEAÑOS» para imprimir (public/descargas/banderin-feliz-cumpleanos.pdf).

Un banderín por hoja, 15 cm de ancho por 20 cm de alto más una pestaña de 2 cm para doblar
sobre el cordón. Todo cabe en la zona común de A4 y carta, así que se imprime a tamaño real
en cualquiera de los dos. Fuente Helvetica Bold (de las 14 estándar de PDF: no se incrusta
y trae la Ñ). Uso: /usr/bin/python3 scripts/descargas/banderin-feliz-cumpleanos.py
"""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.pdfgen import canvas

OUT = Path(__file__).resolve().parents[2] / 'public' / 'descargas' / 'banderin-feliz-cumpleanos.pdf'
W, H = A4
ANCHO, ALTO, PESTANA = 150 * mm, 200 * mm, 20 * mm
# Colores del sitio (coral, ciruela, menta suave, mostaza suave) pasados a RGB.
COLORES = [HexColor('#E5566B'), HexColor('#4A3B63'), HexColor('#5BA89A'), HexColor('#E8A33D')]
TINTA = HexColor('#3A2F4A')
CORTE = HexColor('#9A93A6')


def marco(c, color):
    x0 = (W - ANCHO) / 2
    top = (H + ALTO + PESTANA) / 2  # borde superior de la pestaña
    base = top - PESTANA  # línea de doblez
    punta = (W / 2, base - ALTO)
    # pestaña (blanca) con línea de corte
    c.setStrokeColor(CORTE)
    c.setDash(3, 3)
    c.setLineWidth(0.6)
    c.rect(x0, base, ANCHO, PESTANA, stroke=1, fill=0)
    # triángulo de color
    c.setDash()
    c.setFillColor(color)
    p = c.beginPath()
    p.moveTo(x0, base)
    p.lineTo(x0 + ANCHO, base)
    p.lineTo(*punta)
    p.close()
    c.drawPath(p, stroke=0, fill=1)
    # contorno de corte del triángulo
    c.setDash(3, 3)
    c.setStrokeColor(CORTE)
    p = c.beginPath()
    p.moveTo(x0, base)
    p.lineTo(*punta)
    p.lineTo(x0 + ANCHO, base)
    c.drawPath(p, stroke=1, fill=0)
    # línea de doblez
    c.setDash(1, 2)
    c.line(x0, base, x0 + ANCHO, base)
    c.setDash()
    c.setFont('Helvetica', 7)
    c.setFillColor(CORTE)
    c.drawCentredString(W / 2, base + PESTANA - 8 * mm, 'doblar por la línea punteada y pasar el cordón por dentro')
    return base


def letra(c, ch, color):
    base = marco(c, color)
    c.setFillColor(white)
    size = 300 if ch != 'Ñ' else 270
    c.setFont('Helvetica-Bold', size)
    # centro óptico del triángulo: un tercio de la altura desde la base
    y = base - ALTO * 0.36 - size * 0.36
    c.drawCentredString(W / 2, y, ch)
    c.showPage()


def corazon(c, color):
    base = marco(c, color)
    cx, cy, s = W / 2, base - ALTO * 0.40, 32 * mm
    c.setFillColor(white)
    p = c.beginPath()
    p.moveTo(cx, cy - s * 0.9)
    p.curveTo(cx - s * 1.4, cy - s * 0.1, cx - s * 0.9, cy + s * 1.0, cx, cy + s * 0.35)
    p.curveTo(cx + s * 0.9, cy + s * 1.0, cx + s * 1.4, cy - s * 0.1, cx, cy - s * 0.9)
    p.close()
    c.drawPath(p, stroke=0, fill=1)
    c.showPage()


def portada(c):
    c.setFillColor(TINTA)
    c.setFont('Helvetica-Bold', 22)
    c.drawString(25 * mm, H - 45 * mm, 'Banderín «FELIZ CUMPLEAÑOS» para imprimir')
    c.setFont('Helvetica', 11.5)
    lineas = [
        '19 hojas: 15 letras y 4 corazones (uno para cada punta, uno entre las dos palabras y uno de repuesto).',
        '',
        'Cómo imprimirlo',
        '•  Tamaño real (100 %, sin «ajustar a la página»). Sirve en A4 y en carta.',
        '•  Cartulina o papel de 180 a 220 g, para que no se doble con el aire.',
        '•  Si tu impresora deja márgenes grandes, imprime una hoja de prueba primero.',
        '',
        'Cómo armarlo',
        '1. Recorta cada banderín por la línea punteada exterior, con la pestaña de arriba.',
        '2. Dobla la pestaña hacia atrás por la línea de puntos finos y pégala con cinta doble faz,',
        '    dejando un túnel para el cordón.',
        '3. Pasa un cordón, cinta o lana de unos 4,5 m en este orden: corazón, F-E-L-I-Z, corazón,',
        '    C-U-M-P-L-E-A-Ñ-O-S, corazón. Deja 3 a 5 cm entre banderines.',
        '4. Colgado mide unos 3,5 m (sin las puntas del cordón para amarrar): si tu pared es más angosta,',
        '    cuélgalo en dos filas (FELIZ arriba, CUMPLEAÑOS abajo) o en curva.',
        '',
        'Cómo colgarlo sin dañar la pintura: ganchos adhesivos removibles en los extremos y,',
        'si el tramo es largo, uno en el centro.',
        '',
        'Más ideas para el letrero y la decoración: cursodeglobosonline.com/blog/letrero-de-feliz-cumpleanos/',
    ]
    y = H - 62 * mm
    for ln in lineas:
        bold = ln in ('Cómo imprimirlo', 'Cómo armarlo')
        c.setFont('Helvetica-Bold' if bold else 'Helvetica', 12.5 if bold else 11.5)
        c.drawString(25 * mm, y, ln)
        y -= 7.2 * mm
    # muestra pequeña de la tira
    seq = ['♥'] + list('FELIZ') + ['♥'] + list('CUMPLEAÑOS') + ['♥']
    x, y0, w = 25 * mm, 40 * mm, 8.6 * mm
    for i, ch in enumerate(seq):
        col = COLORES[i % len(COLORES)]
        c.setFillColor(col)
        p = c.beginPath()
        p.moveTo(x, y0)
        p.lineTo(x + w * 0.9, y0)
        p.lineTo(x + w * 0.45, y0 - w * 1.2)
        p.close()
        c.drawPath(p, stroke=0, fill=1)
        if ch != '♥':
            c.setFillColor(white)
            c.setFont('Helvetica-Bold', 9)
            c.drawCentredString(x + w * 0.45, y0 - w * 0.55, ch)
        x += w
    c.setStrokeColor(TINTA)
    c.setLineWidth(0.5)
    c.line(22 * mm, y0, x + 2 * mm, y0)
    c.showPage()


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUT), pagesize=A4, pageCompression=1)
    c.setTitle('Banderín Feliz cumpleaños para imprimir')
    c.setAuthor('Curso de Globos Online')
    c.setSubject('15 banderines con letras y 4 corazones, 15 × 20 cm, A4 y carta')
    portada(c)
    i = 0
    corazon(c, COLORES[i % 4]); i += 1
    for ch in 'FELIZ':
        letra(c, ch, COLORES[i % 4]); i += 1
    corazon(c, COLORES[i % 4]); i += 1
    for ch in 'CUMPLEAÑOS':
        letra(c, ch, COLORES[i % 4]); i += 1
    corazon(c, COLORES[i % 4]); i += 1
    corazon(c, COLORES[i % 4])
    c.save()
    print(OUT, OUT.stat().st_size)


if __name__ == '__main__':
    main()
