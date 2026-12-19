/* AhyMart neural Bangla TTS — human-like voice for shopkeeper chat/call.
   Primary: Microsoft Edge neural voice bn-BD-NabanitaNeural via the public
   Edge read-aloud protocol (same one the open-source edge-tts uses; the
   TrustedClientToken below is Edge's public client constant, not a user
   credential — no card/key/account needed).
   Fallback: Google Translate TTS (bn), chunked. Last resort is the
   browser's own speechSynthesis, handled on the frontend.
   POST {text} or GET ?text=...  -> audio/mpeg. Text capped at 600 chars. Prosody rate +28% (natural pitch) so replies do not drag. */

const EDGE_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const EDGE_VERSION = "2-143.0.3650.75";
const VOICE = "bn-BD-NabanitaNeural";
const MAX_CHARS = 600;

const cleanText = (t) =>
  String(t || "")
    .replace(/\[\[[^\]]+\]\]/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/#product-\d+/g, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}•]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_CHARS);

const xmlEscape = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
   .replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/* Sec-MS-GEC v2 token (ported from open-source edge-tts DRM; verified
   byte-identical tokens vs the Python implementation). */
const S0=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
const S1=[0xfd9fbea2,0x91243ce7,0xbe499094,0xcd2e1e0a,0x6c006f49,0x4bd35ab,0xfeb0a7e4,0x3effbd2];
const SCH=[0xeb24bf9e,0x1558691f,0xa0c09ee2,0xcfa32ba,0xa622ee8c,0xd1dd9491,0xc0dd25a0,0xf9e70ab6,0xf0c31573,0x7058ce4e,0x7188e606,0xe5ab33,0xd258b060,0x72766564];
const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
const CS=[[0xe82e91b1,0xb32700d0],[0x44de24c6,0x88dff51d],[0x3beb65bc,0x29514038],[0xc89c5933,0xb328cbdf],[0x8d1ec211,0xd405b4d5],[0x314ef5d5,0x26e55f3c],[0xe92491b1,0x607801c6],[0xf0a5b9d5,0x82b2c1fb],[0x6064cf3,0xfa51a3da],[0xda79fa60,0x207cc464],[0xbed20560,0x3c3c74f3],[0x89f9c9f8,0xd2d14b61],[0x35fa38c6,0xbb04a2c1],[0xcb49e3c6,0xc5626167]];const _M=0xFFFFFFFF, ADJ=0xC9DC06A7;
const BK=K.slice(); BK[14]=ADJ;
const rol16=v=>(((v<<16)|(v>>>16))>>>0);
const sigma0=v=>(((v>>>7)^(v<<25)^(v>>>18)^(v<<14)^(v>>>3))>>>0);
const sigma1=v=>(((v>>>17)^(v<<15)^(v>>>19)^(v<<13)^(v>>>10))>>>0);
const rotr=(x,n)=>(((x>>>n)|(x<<(32-n)))>>>0);
function rounds(state,words,first=0){
 let [a,b,c,d,e,f,g,h]=state; const constants=first===14?BK:K;
 for(let i=first;i<64;i++){
  const t1=(h+(rotr(e,6)^rotr(e,11)^rotr(e,25))+((e&f)^(~e&g))+constants[i]+words[i])>>>0;
  const t2=((rotr(a,2)^rotr(a,13)^rotr(a,22))+((a&b)^(a&c)^(b&c)))>>>0;
  h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
 }
 return [a,b,c,d,e,f,g,h];
}
function expand(words,first=16){
 for(let i=first;i<64;i++){
  const x=words[i-2],y=words[i-15];
  words.push((sigma1(x)+words[i-7]+sigma0(y)+words[i-16])>>>0);
 }
}
const be=(data,o,n)=>{let v=0;for(let i=0;i<n;i++)v=((v<<8)|data[o+i])>>>0;return v;};
function shaInit(data){
 const words=new Array(14).fill(0); words.push(be(data,0,3)); words.push(be(data,3,4));
 for(let i=16;i<30;i++){
  let value=SCH[i-16];
  if(i-2>=14)value+=(i===16?(sigma1(words[i-2])^0x000B92C0)>>>0:sigma1(words[i-2]));
  if(i-7>=14)value+=words[i-7];
  if(i-15>=14)value+=(i===29?(sigma0(words[i-15])^0x059C0B80)>>>0:sigma0(words[i-15]));
  words.push(value>>>0);
 }
 words.push((sigma1(words[28])+words[23]+sigma0(words[15])+words[14]+ADJ-K[14])>>>0);
 expand(words,31);
 const working=rounds(S1,words,14);
 return S0.map((x,i)=>(x+working[i])>>>0);
}
function shaDigest(data){
 const length=57+data.length;
 const rest=[...data.slice(7),0x80];
 while((rest.length+8)%64!==0)rest.push(0);
 const bits=length*8;
 for(let i=7;i>=0;i--)rest.push(Math.floor(bits/2**(8*i))%256);
 let state=shaInit(data);
 for(let o=0;o<rest.length;o+=64){
  const words=[]; for(let i=0;i<16;i++)words.push(be(rest,o+i*4,4));
  expand(words);
  const working=rounds(state,words);
  state=state.map((x,i)=>(x+working[i])>>>0);
 }
 const out=[]; for(const w of state)for(let i=3;i>=0;i--)out.push((w>>>(8*i))&255);
 return out;
}
function wordsLE(data){
 const padded=[...data]; while(padded.length%4)padded.push(0);
 const words=[];
 for(let i=0;i<padded.length;i+=4)words.push((padded[i]|(padded[i+1]<<8)|(padded[i+2]<<16)|(padded[i+3]<<24))>>>0);
 if(words.length%2)words.push(0);
 return words;
}
function cs64(data,digest){
 const le=o=>(digest[o]|(digest[o+1]<<8)|(digest[o+2]<<16)|(digest[o+3]<<24))>>>0;
 const keyA=(le(0)|1)>>>0, keyB=(le(4)|1)>>>0;
 const factors=[Math.imul(keyA,0x82893933)>>>0,Math.imul(keyB,0x82893933)>>>0];
 const terms=CS.map(([coef],i)=>Math.imul(coef,factors[i%2])>>>0);
 const offsets=CS.map(([,off])=>off);
 wordsLE([0,...data]).forEach((word,index)=>{
  let term=Math.imul(word,index%2===0?keyA:keyB)>>>0;
  let offset=Math.imul(rol16(word),index%2===0?0xEF0569FB:0xC31713DB)>>>0;
  if(index===0){term=(term+Math.imul(0xF2F90B1A,factors[0]))>>>0;offset=(offset+0x0B1A0000)>>>0;}
  terms.push(term);offsets.push(offset);
 });
 let swapAcc=0,swapLast=0,state=0,acc=0;
 for(let index=0;index<terms.length;index+=2){
  const x=terms[index],y=terms[index+1];
  let t=rol16((offsets[index]+x)>>>0);
  let q=Math.imul(t,0x76F50F34)>>>0;
  swapAcc=(swapAcc+Math.imul(rol16(q),0xC3EFEA97)+q)>>>0;
  t=rol16((offsets[index+1]+y)>>>0);
  q=Math.imul(t,0x1881CE3C)>>>0;
  swapLast=(Math.imul(rol16(q),0x35BD1EC9)+q)>>>0;
  swapAcc=(swapAcc+swapLast)>>>0;
  state=Math.imul(state,keyA)>>>0; state=(state+x)>>>0;
  state=Math.imul(rol16(state),0xCF98B111)>>>0;
  state=Math.imul(rol16(state),0x87085B9F)>>>0;
  state=Math.imul(rol16(state),0x12CEB96D)>>>0;
  state=Math.imul(rol16(state),0x257E1D83)>>>0;
  acc=(acc+state)>>>0;
  t=Math.imul(state,keyB)>>>0; t=(t+y)>>>0;
  t=Math.imul(rol16(t),0xA27416F5)>>>0;
  t=Math.imul(rol16(t),0xD38396FF)>>>0;
  state=Math.imul(rol16((Math.imul(rol16(t),0x7C932B89)>>>0)),0xBFA49F69)>>>0;
  acc=(acc+state)>>>0;
 }
 return [(swapLast^state)>>>0,(swapAcc^acc)>>>0];
}
const hex=bs=>bs.map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
function secMsGecV2(unixSeconds){
 let ticks=unixSeconds+11644473600; ticks-=ticks%300; ticks*=1e7;
 const data=[...new TextEncoder().encode(`${ticks.toFixed(0)}6A5AA1D4EAFF4E9FB37E23D68491D6F4`)];
 const digest=shaDigest(data);
 const cs=cs64(data,digest);
 const csBytes=[]; for(const w of cs)for(let i=0;i<4;i++)csBytes.push((w>>>(8*i))&255);
 return `${hex(csBytes)}-${hex(digest)}`;
}


async function edgeConnect(url) {
  /* Cloudflare Workers: outbound WebSocket via fetch upgrade. */
  if (typeof WebSocketPair !== "undefined") {
    const muid = [...crypto.getRandomValues(new Uint8Array(16))]
      .map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    const resp = await fetch(url.replace(/^wss:/, "https:"), {
      headers: {
        Upgrade: "websocket",
        Pragma: "no-cache",
        "Cache-Control": "no-cache",
        Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
          "(KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
        "Accept-Language": "en-US,en;q=0.9",
        Cookie: `muid=${muid};`,
      },
    });
    const ws = resp.webSocket;
    if (!ws) throw new Error("edge ws upgrade failed: " + resp.status);
    ws.accept();
    return ws;
  }
  /* Node / other runtimes with a client WebSocket (local testing). */
  const ws = new WebSocket(url);
  ws.binaryType = "arraybuffer";
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", () => reject(new Error("edge ws error")), { once: true });
  });
  return ws;
}

async function edgeTts(text) {
  const gec = secMsGecV2(Date.now() / 1000);
  const url =
    "wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1" +
    `?TrustedClientToken=${EDGE_TOKEN}&ConnectionId=${crypto.randomUUID().replace(/-/g, "")}` +
    `&Sec-MS-GEC=${gec}&Sec-MS-GEC-Version=${EDGE_VERSION}`;
  const ws = await edgeConnect(url);
  const chunks = [];
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("edge tts timeout")), 8000);
      const done = (fn, arg) => { clearTimeout(timer); fn(arg); };
      ws.addEventListener("message", (ev) => {
        if (typeof ev.data === "string") {
          if (ev.data.includes("Path:turn.end")) done(resolve);
          return;
        }
        const buf = new Uint8Array(ev.data);
        if (buf.length < 2) return;
        const headerLen = (buf[0] << 8) | buf[1];
        const header = new TextDecoder().decode(buf.slice(2, 2 + headerLen));
        if (header.includes("Path:audio") && buf.length > 2 + headerLen)
          chunks.push(buf.slice(2 + headerLen));
      });
      ws.addEventListener("error", () => done(reject, new Error("edge ws error")));
      ws.addEventListener("close", () => done(resolve));
      const ts = new Date().toISOString();
      ws.send(
        `X-Timestamp:${ts}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
        JSON.stringify({ context: { synthesis: { audio: {
          metadataoptions: { sentenceBoundaryEnabled: "false", wordBoundaryEnabled: "false" },
          outputFormat: "audio-24khz-48kbitrate-mono-mp3",
        } } } })
      );
      const ssml =
        `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='bn-BD'>` +
        `<voice name='${VOICE}'><prosody pitch='+0Hz' rate='+28%' volume='+0%'>` +
        `${xmlEscape(text)}</prosody></voice></speak>`;
      ws.send(
        `X-RequestId:${crypto.randomUUID().replace(/-/g, "")}\r\n` +
        `Content-Type:application/ssml+xml\r\nX-Timestamp:${ts}Z\r\nPath:ssml\r\n\r\n${ssml}`
      );
    });
  } finally {
    try { ws.close(); } catch (e) {}
  }
  if (!chunks.length) throw new Error("edge tts: no audio");
  const total = chunks.reduce((n, c) => n + c.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  return out;
}

/* Google Translate TTS fallback: ~180 chars per request, MP3 frames concat. */
async function googleTts(text) {
  const parts = [];
  let rest = text;
  while (rest.length > 180) {
    let cut = rest.lastIndexOf("।", 180);
    if (cut < 60) cut = rest.lastIndexOf(" ", 180);
    if (cut < 60) cut = 180;
    parts.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) parts.push(rest);
  /* Parallel fetch (order preserved) — sequential parts added seconds. */
  const bufs = await Promise.all(parts.map(async (p) => {
    const u = "https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=" +
      encodeURIComponent(p);
    const r = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!r.ok) throw new Error("google tts " + r.status);
    return new Uint8Array(await r.arrayBuffer());
  }));
  const total = bufs.reduce((n, c) => n + c.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of bufs) { out.set(c, off); off += c.length; }
  return out;
}

export async function onRequest(context) {
  const { request } = context;
  let text = "";
  if (request.method === "POST") {
    try { text = (await request.json()).text || ""; } catch (e) {}
  } else {
    text = new URL(request.url).searchParams.get("text") || "";
  }
  text = cleanText(text);
  if (!text)
    return new Response(JSON.stringify({ error: "text required" }), {
      status: 400, headers: { "Content-Type": "application/json" },
    });

  let audio = null, engine = "";
  /* Edge WS occasionally drops the first connection; one fresh retry
     is faster and far more human than dropping to Google voice. */
  for (let attempt = 0; attempt < 2 && !audio; attempt++) {
    try { audio = await edgeTts(text); engine = "edge-neural"; } catch (e) {}
  }
  if (!audio) {
    try { audio = await googleTts(text); engine = "google"; } catch (e2) {}
  }
  if (!audio)
    return new Response(JSON.stringify({ error: "tts unavailable", fallback: true }), {
      status: 503, headers: { "Content-Type": "application/json" },
    });

  return new Response(audio, {
    headers: {
      "Content-Type": "audio/mpeg",
      "X-TTS-Engine": engine,
      "Cache-Control": "public, max-age=86400",
      "Content-Length": String(audio.length),
    },
  });
}
