import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
const output = path.join(root, 'dist');
const ignoredRoot = new Set(['.git', '.gitignore', 'node_modules', 'dist', 'scripts', 'docs', 'README.md', 'vercel.json', 'netlify.toml', 'package.json', 'package-lock.json']);
const pages = [
  { file: 'index.html', route: '' },
  { file: 'servicios/index.html', route: 'servicios/' },
  { file: 'nosotros/index.html', route: 'nosotros/' },
  { file: 'contacto/index.html', route: 'contacto/' },
  { file: 'politica-de-privacidad/index.html', route: 'politica-de-privacidad/' }
];
async function copyTree(source, destination) {
  await mkdir(destination, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name === 'originales' && source.includes(path.join('assets', 'images'))) continue;
    if (entry.isDirectory() && entry.name === 'catalogo' && source.endsWith(path.join('assets', 'images'))) continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) await copyTree(from, to);
    else await copyFile(from, to);
  }
}
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (ignoredRoot.has(entry.name)) continue;
  const source = path.join(root, entry.name);
  const target = path.join(output, entry.name);
  if (entry.isDirectory()) await copyTree(source, target);
  else await copyFile(source, target);
}
await copyFile(
  path.join(root, 'assets', 'images', 'catalogo', 'soluciones-digitales-negocio.jpg'),
  path.join(output, 'assets', 'images', 'hero-soluciones-digitales.jpg')
);
const configSource = await readFile(path.join(root, 'assets/js/site-config.js'), 'utf8');
const getConfigString = (key) => configSource.match(new RegExp(`\\b${key}:\\s*"([^"]*)"`))?.[1]?.trim() || '';
const rawSiteUrl = getConfigString('siteUrl');
const verification = getConfigString('googleSiteVerification');
const googleProfile = getConfigString('googleBusinessProfileUrl');
const gtmId = getConfigString('googleTagManagerId');
if (!/^GTM-[A-Z0-9]+$/.test(gtmId)) throw new Error('Configura un ID de contenedor GTM válido en assets/js/site-config.js.');
const gtmHead = `<script>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};var ciberAnalyticsConsent='denied';try{if(localStorage.getItem('ciber-sofia.analytics-consent')==='accepted')ciberAnalyticsConsent='granted'}catch(e){}window.gtag('consent','default',{analytics_storage:ciberAnalyticsConsent,ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','${gtmId}');</script>`;
const gtmBody = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>`;
let baseUrl = null;
if (rawSiteUrl) {
  const parsed = new URL(rawSiteUrl);
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) throw new Error('siteUrl debe ser la URL HTTPS pública del sitio, sin credenciales.');
  parsed.hash = '';
  parsed.search = '';
  parsed.pathname = `${parsed.pathname.replace(/\/+$/, '')}/`;
  baseUrl = parsed;
}
if (baseUrl) {
  const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...pages.map(({route})=>`  <url><loc>${new URL(route,baseUrl).href}</loc></url>`),'</urlset>',''].join('\n');
  await writeFile(path.join(output,'sitemap.xml'),sitemap,'utf8');
  const robotsPath=path.join(output,'robots.txt');
  const robots=(await readFile(robotsPath,'utf8')).replace(/\n?Sitemap:\s*\S+\s*/gi,'').trimEnd();
  await writeFile(robotsPath,`${robots}\nSitemap: ${new URL('sitemap.xml',baseUrl).href}\n`,'utf8');
  for (const page of pages) {
    const file=path.join(output,page.file);
    let html=await readFile(file,'utf8');
    if (html.includes('googletagmanager.com/gtm.js') || html.includes('googletagmanager.com/ns.html')) throw new Error(`Ya hay una etiqueta GTM en ${page.file}; evita instalar duplicados.`);
    html=html.replace(/<head([^>]*)>/i,`<head$1>\n  ${gtmHead}`);
    html=html.replace(/<body([^>]*)>/i,`<body$1>${gtmBody}`);
    const canonical=new URL(page.route,baseUrl).href;
    const image=new URL('assets/images/hero-soluciones-digitales.jpg',baseUrl).href;
    const tags=[
      `<link rel="canonical" href="${canonical}">`,
      `<meta property="og:url" content="${canonical}">`,
      `<meta property="og:image" content="${image}">`,
      `<meta name="twitter:image" content="${image}">`,
      verification?`<meta name="google-site-verification" content="${verification.replace(/[&"<>]/g,'')}">`:''
    ].filter(Boolean).join('\n  ');
    html=html.replace('</head>',`  ${tags}\n</head>`);
    if(page.file==='index.html'){
      const organization={
        '@context':'https://schema.org','@type':'Organization',
        '@id':`${canonical}#organization`,name:'Ciber Sofia Technology',url:canonical,
        logo:new URL('assets/images/logo-ciber-sofia.jpg',baseUrl).href,telephone:'+573215886925',
        address:{'@type':'PostalAddress',addressLocality:'Chiriguaná',addressRegion:'Cesar',addressCountry:'CO'},
        sameAs:googleProfile?[googleProfile]:[]
      };
      const jsonld=`<script type="application/ld+json">${JSON.stringify(organization)}</script>`;
      html=html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,jsonld);
    }
    await writeFile(file,html,'utf8');
  }
}
console.log(baseUrl ? 'Sitio listo en dist/ con sitemap, canonicals y metadatos del dominio.' : 'Sitio listo en dist/. Configura siteUrl para generar sitemap y canonicals absolutos.');
