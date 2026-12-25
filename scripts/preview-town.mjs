// Run from the website project with Node >= 22.13. Only built public files are served.
import {createServer} from 'node:http';
import {isIPv4} from 'node:net';
import {readFile, realpath} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createJuryEnv} from '../town/test-jury.mjs';
import {onRequest} from '../functions/api/jury/index.js';

const host = process.env.TOWN_HOST || '127.0.0.1';
if (!isIPv4(host)) throw Error('Use an IPv4 address for TOWN_HOST');
const base = fileURLToPath(new URL('../dist/',import.meta.url));
const studio = resolve(process.argv[2] || fileURLToPath(new URL('../../../../wongkoo-site/dist/',import.meta.url)));
const sites = [base,studio];
const urls = [18366,18367].map(port => new URL('http://'+host+':'+port));
const env = createJuryEnv();
const mime = {
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2',
  '.ico':'image/x-icon','.jpg':'image/jpeg','.mp4':'video/mp4','.json':'application/json'
};
for (const [index,folder] of sites.entries()) {
  const root = await realpath(folder);
  const home = urls[index];
  const headers = await readFile(resolve(root,'_headers'),'utf8');
  const csp = headers.match(/Content-Security-Policy: (.*)/)[1];
  await readFile(resolve(root,'town/index.html'));
  createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Robots-Tag','noindex, nofollow');
    res.setHeader('X-Content-Type-Options','nosniff');
    const fail = code => res.writeHead(code).end();
    if (req.headers.host !== home.host) return fail(400);
    try {
      const {pathname} = new URL(req.url,home);
      if (/^\/api\/jury(?:\/|$)/.test(pathname)) {
        const request = new Request(home.origin+pathname,{method:req.method,headers:req.headers,
          ...(req.method==='POST'?{body:req,duplex:'half'}:{})});
        const result=await onRequest({request,env});
        res.writeHead(result.status,Object.fromEntries(result.headers));
        return res.end(Buffer.from(await result.arrayBuffer()));
      }
      if (!['GET','HEAD'].includes(req.method)) return fail(405);
      const path = await realpath(resolve(root,'.'+decodeURIComponent(pathname)+(pathname.endsWith('/')?'index.html':'')));
      if (!path.startsWith(root+sep)) return fail(404);
      let body = await readFile(path);
      if (pathname === '/town/assets/links.js') {
        // Give the two production roles to two local origins, without publishing links to live sites.
        body = body.toString().replace('https://petterdays.app',urls[0].origin).replace('https://wongkoo.group',urls[1].origin);
      }
      res.setHeader('Content-Security-Policy',csp);
      res.setHeader('Content-Type',mime[extname(path)] || 'application/octet-stream');
      res.end(body);
    } catch (e) {
      fail(['ENOENT','EISDIR','ENOTDIR'].includes(e.code)?404:400);
    }
  }).listen(Number(home.port),host,()=> console.log(home.origin+'/town/'));
}
