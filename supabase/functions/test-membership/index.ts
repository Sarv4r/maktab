// Older clients still call this endpoint. Do not reactivate membership checks.
Deno.serve((req:Request)=>{
  const headers={"Access-Control-Allow-Origin":"https://sarv4r.github.io","Access-Control-Allow-Headers":"authorization,apikey,x-client-info,content-type","Cache-Control":"no-store"};
  if(req.method==="OPTIONS")return new Response(null,{headers});
  return Response.json({state:"inactive"},{headers});
});
