# Fotos de la fase 2 (12 artículos nuevos, dic-2026 a feb-2027)

Mismo método que el lote: [`GUIA.md`](GUIA.md) (prompts, física, dos candidatas por foto, retoques, tope de 5 llamadas por foto), [`OFICIO-globos.md`](OFICIO-globos.md) y [`JUEZ.md`](JUEZ.md). El gasto lo lleva `gen.py` en `gasto.csv`, con tope compartido de **USD 40** para todo el lote (ya van unos 20). Si responde «TOPE ALCANZADO», para y avísalo. Nunca imprimas claves. Esto corre en la API de Gemini, no en la GPU local.

## Lo que cambia

1. **Discover manda en la foto principal.** `hero` es la tarjeta que Google muestra en Discover: tiene que ser la foto más vistosa y clara del tema (la pieza terminada, bien iluminada, con color), 16:9, sin texto, logos, marcas, letras ni números legibles, sin collage. Para `hero`, las dos candidatas salen con `gemini-3-pro-image`; si ninguna pasa, un retoque o una tercera.
2. **Internas más baratas:** `1` y `2` con `gemini-3.1-flash-image` en las dos candidatas (en el lote fueron igual de buenas para mesas de materiales y detalles).
3. **Escenas difíciles de estos temas:**
   - Letras y números (letrero, graduación, Año Nuevo): ninguna letra legible. Letras metalizadas de canto, desenfocadas o vistas de lado; banderines lisos sin letras; el año, nunca.
   - Luz negra y LED (fiesta neón, globos LED): la luz sale de una fuente visible y coherente; los globos que brillan bajo UV son de colores neón, el resto se ve oscuro; las luces LED dentro de un burbuja son una guirnalda con su cable y su pila, no puntos flotando.
   - Confeti y cañón: el confeti cae con física real (papel liviano, no suspendido en el aire sin razón); nadie apunta el cañón a una cara.
   - Carros: ninguna placa legible ni marca de carro reconocible (emblemas lisos); los globos no tapan parabrisas, ventanas, espejos, luces ni placa.
   - Torta: la torta se ve comestible y real; el topper de mini globos va sobre palitos y no toca la crema con el látex.
   - Sin niños identificables (preescolar y graduación: escenario o mesa sin personas, o manos adultas).
4. Al terminar cada artículo, escribe `elegidas/<slug>.json` y `notas/<slug>.md` como en el lote. **No exportes ni apruebes tú**: eso lo hace el juez.
