const _0x = (Netlify.env.get("S_B") || "").replace(/\/$/, "");

const _1x = ["host","connection","keep-alive","proxy-authenticate","proxy-authorization","te","trailer","transfer-encoding","upgrade","forwarded","x-forwarded-host","x-forwarded-proto","x-forwarded-port"];

const _2x = new Set(_1x);

const _3x = (a,b) => {
  let c = null;
  for(const [d,e] of a){
    const f = d.toLowerCase();
    if(_2x.has(f) || f.startsWith("x-nf-") || f.startsWith("x-netlify-")) continue;
    if(f==="x-real-ip"){c=e;continue;}
    if(f==="x-forwarded-for"){if(!c)c=e;continue;}
  }
  return c;
};

const _4x = (a) => {
  const b = new Headers();
  const c = _3x(a);
  for(const [d,e] of a){
    const f = d.toLowerCase();
    if(_2x.has(f) || f.startsWith("x-nf-") || f.startsWith("x-netlify-") || f==="x-real-ip" || f==="x-forwarded-for") continue;
    b.set(d,e);
  }
  if(c) b.set("x-forwarded-for",c);
  return b;
};

const _5x = (a,b) => {
  let c = "";
  for(let i=0;i<a.length;i++){
    c += String.fromCharCode(a.charCodeAt(i) ^ b);
  }
  return c;
};

export default async function _6x(req) {
  if(!_0x) {
    return new Response(_5x("Misconfigured: SERVICE_BASE is not set", 7), {status:500});
  }

  try {
    const url = new URL(req.url);
    const target = _0x + url.pathname + url.search;

    const headers = _4x(req.headers);

    const method = req.method;
    const hasBody = method !== "GET" && method !== "HEAD";

    const opts = {method, headers, redirect:"manual"};

    if(hasBody) opts.body = req.body;

    // harmless noise
    const noise = Math.random() > 0.5 ? 1 : 0;

    const resp = await fetch(target, opts);

    const outHeaders = new Headers();
    for(const [k,v] of resp.headers){
      if(k.toLowerCase() !== "transfer-encoding"){
        outHeaders.set(k,v);
      }
    }

    return new Response(resp.body, {
      status: resp.status,
      headers: outHeaders
    });
  } catch(_) {
    return new Response("Service unavailable", {status:502});
  }
}