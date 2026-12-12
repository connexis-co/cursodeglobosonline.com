// Alias permanentes de material editorial público. Si cambia la portada en EmDash,
// se usa su nueva URL original hasta asignarle un nombre distinto.
const pairs: [string, string][] = [
  ["/_emdash/api/media/file/01M74WAQ0PR6YD6GXV0B7KZ2RM.jpg", "/fotos/curso-de-globoflexia.jpg"],
  ["/_emdash/api/media/file/01M74WAWTFTWKDWXRD30AKD276.jpg", "/fotos/curso-de-flores-con-globos.jpg"],
  ["/_emdash/api/media/file/01M74WB2ZA2S6ZMBQZYJP56X9P.jpg", "/fotos/curso-de-bouquets-de-globos.jpg"],
  ["/_emdash/api/media/file/01M74WB8Z3XR0V4NV5DDMNBMHD.jpg", "/fotos/curso-de-globos-burbuja.jpg"],
  ["/_emdash/api/media/file/01M74WBE5N1YKP26GRG0RRGNNE.jpg", "/fotos/curso-de-decoracion-con-globos.jpg"],
  ["/_emdash/api/media/file/01M74WBMB77T1WBTR8NJR9N87Z.jpg", "/fotos/globos-con-confeti.jpg"],
  ["/_emdash/api/media/file/01M74WBTD25C7WVYYC7259CSNR.jpg", "/fotos/perrito-con-globo.jpg"],
  ["/_emdash/api/media/file/01M74WCJ078S9GKXTSBHN5WNYF.jpg", "/fotos/decoracion-con-globos-para-bautizo.jpg"],
  ["/_emdash/api/media/file/01M74WCRPPSMN0YPVYQZFXS7NZ.jpg", "/fotos/decoracion-revelacion-de-genero-con-globos.jpg"],
  ["/_emdash/api/media/file/01M74WCYDNTR0Y8RH4GN2B3SAW.jpg", "/fotos/decoracion-de-dinosaurios-con-globos.jpg"],
  ["/_emdash/api/media/file/01M74WD3SNW09YZJBJKA4BB6RR.jpg", "/fotos/decoracion-de-san-valentin-con-globos.jpg"],
  ["/_emdash/api/media/file/01M8XQDJTP7A4MS4ERF6END9VK.webp", "/fotos/decoracion-navidena-para-puertas-con-globos.webp"],
  ["/_emdash/api/media/file/01M8XR68Q3CYS55V3BY1A70BSG.webp", "/fotos/tanque-de-helio-para-globos.webp"],
  ["/_emdash/api/media/file/01M8XR6NYA0XFWAE6YHARESVJQ.webp", "/fotos/decoracion-de-reyes-magos-con-globos.webp"],
  ["/_emdash/api/media/file/01M8XR71Q8XGZ9BV111TH1CEYC.webp", "/fotos/centros-de-mesa-para-bautizo.webp"],
  ["/_emdash/api/media/file/01M8XR7B2RZGNJPZKHTG5G87VS.webp", "/fotos/centros-de-mesa-para-boda.webp"],
  ["/_emdash/api/media/file/01M8XRATYHYJY421B74X30G59X.webp", "/fotos/decoracion-de-cumpleanos.webp"],
  ["/_emdash/api/media/file/01M8XRQKVMD2KCN12XY14QDBPA.webp", "/fotos/globos-metalicos.webp"],
  ["/_emdash/api/media/file/01M8XRQWTRKPADPEHVAW9PVEG2.webp", "/fotos/inflador-de-globos.webp"],
  ["/_emdash/api/media/file/01M8XRW85Z0J77JJVBKX3PXXMH.webp", "/fotos/mesa-de-dulces-con-globos.webp"],
  ["/_emdash/api/media/file/01M9N7W0Q3JWG97YFZVMBJ95QY.webp", "/fotos/calibrador-de-globos.webp"],
  ["/_emdash/api/media/file/06R7ZDBXYZ7R3FTBHSZ61DVD3W.jpg", "/fotos/decoracion-con-globos-halloween.jpg"],
  ["/_emdash/api/media/file/07CX60V4ES9NFQBETWE96SRQD7.jpg", "/fotos/decoracion-con-globos-para-mujer.jpg"],
  ["/_emdash/api/media/file/0C6DKXRD7A1WGEVJEPHKRZ3AT1.jpg", "/fotos/como-inflar-un-globo-burbuja.jpg"],
  ["/_emdash/api/media/file/0S3QQ27V58H6HQKSSXZSDW0GE3.jpg", "/fotos/decoracion-con-globos-rosa-y-dorado.jpg"],
  ["/_emdash/api/media/file/10QHBN23V1D5JRS8G5SFATD6KM.jpg", "/fotos/bouquet-de-globos.jpg"],
  ["/_emdash/api/media/file/1FJS0W0XJ0BV97S2VRFAQN75Y2.jpg", "/fotos/decoracion-con-cortinas-y-globos.jpg"],
  ["/_emdash/api/media/file/216JNW4S1X9EXZH9YBKJRMJQ49.jpg", "/fotos/globoflexia.jpg"],
  ["/_emdash/api/media/file/2JNWZ1ESY4Z1MT1X3CGA19QV9S.jpg", "/fotos/decoracion-con-globos-para-graduacion.jpg"],
  ["/_emdash/api/media/file/2M55A2HTRWEJKMP8DXBG1EKY07.jpg", "/fotos/guirnalda-de-globos.jpg"],
  ["/_emdash/api/media/file/2VYKSAGNS9A338NDGVTXJE5FQE.jpg", "/fotos/decoracion-con-globos-para-hombre.jpg"],
  ["/_emdash/api/media/file/3HQMBMZPRVMWVVWDY5KPHKRPEC.jpg", "/fotos/columnas-de-globos.jpg"],
  ["/_emdash/api/media/file/3K55M20FBWH9BXA20PZES798K1.jpg", "/fotos/cuanto-dura-un-globo-con-helio.jpg"],
  ["/_emdash/api/media/file/3PZZK8SFW32K6BZGW8F4652NKF.jpg", "/fotos/centros-de-mesa-con-globos.jpg"],
  ["/_emdash/api/media/file/40MWR8KEXY46CE8T6DGCA0GYZH.jpg", "/fotos/arco-de-globos.jpg"],
  ["/_emdash/api/media/file/4MBBFDAVNP7JDM1VXTZ2PDWMD9.jpg", "/fotos/flores-con-globos.jpg"],
  ["/_emdash/api/media/file/4MH1HN563JWH92NYPFRTVKRBZ2.jpg", "/fotos/decoracion-con-globos.jpg"],
  ["/_emdash/api/media/file/4W6W4GVDKM7BZTHCYWCENATR2S.jpg", "/fotos/decoracion-con-globos-para-boda.jpg"],
  ["/_emdash/api/media/file/4XJ2Y24C69YR66ZBXA1FANQMG7.jpg", "/fotos/decoracion-con-globos-para-primera-comunion.jpg"],
  ["/_emdash/api/media/file/515N6F7KRZ0KXW1K2R2KEZW5FQ.jpg", "/fotos/como-inflar-globos-largos.jpg"],
  ["/_emdash/api/media/file/5GR8ZNXNYSQVGY0RTH0061TK25.jpg", "/fotos/como-decorar-con-globos-en-la-pared.jpg"],
  ["/_emdash/api/media/file/5NNNF8AK7P6WM1Z0YKKXPT9EYS.jpg", "/fotos/figuras-con-globos.jpg"],
  ["/_emdash/api/media/file/5W75M2QJYE71NMW29WY8P691RP.jpg", "/fotos/decoracion-con-globos-virgen-de-guadalupe.jpg"],
  ["/_emdash/api/media/file/5X0KF42SN2SE9M014CR6HFSCVW.jpg", "/fotos/decoracion-para-ano-nuevo-con-globos.jpg"],
  ["/_emdash/api/media/file/6XCBEMX45NCP43S5PPQ483GK8Y.jpg", "/fotos/como-inflar-globos.jpg"],
  ["/_emdash/api/media/file/72R638FREXNXHW4W9F29PNY9QX.jpg", "/fotos/globos-burbuja-decorados.jpg"],
  ["/_emdash/api/media/file/7480907WVMWNYXDZBQ6HB9CMAM.jpg", "/fotos/decoracion-navidena-con-globos.jpg"],
  ["/_emdash/api/media/file/7RS6CBNT5DET2MRCJ0YD7S6VTK.jpg", "/fotos/cuanto-cobrar-por-decoracion-con-globos.jpg"],
  ["/_emdash/api/media/file/7Z79T3DKH8XASXAVER7SV4M986.jpg", "/fotos/tipos-y-tamanos-de-globos.jpg"],
];
const names = new Map(pairs);
const media = new Map(pairs.map(([file, alias]) => [alias, file]));

export function publicPhoto(src: string) {
  const prefix = 'https://cursodeglobosonline.com/';
  const path = src.startsWith(prefix) ? src.slice(prefix.length - 1) : src;
  return names.get(path) ?? src;
}

export const originalPhoto = (path: string) => media.get(path);
