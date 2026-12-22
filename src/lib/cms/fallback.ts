/**
 * Lee con `build`; si la base falla, usa la última copia buena. Solo relanza el error cuando no
 * hay copia: mejor una página de hace un rato que un error para quien está leyendo o comprando.
 */
export async function buildOrLast<T>(build:()=>Promise<T>,last:()=>Promise<T|null>,onStale:(error:unknown)=>void):Promise<T> {
 try{return await build();}
 catch(error){
  const copy=await last().catch(()=>null);
  if(copy===null)throw error;
  onStale(error);return copy;
 }
}
