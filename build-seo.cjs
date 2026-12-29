'use strict';
function parseTranslations(s){let out={};for(let lang of ['ar','fr','en']){let start=s.indexOf(lang+':{');if(start<0)throw Error('missing '+lang);let end=s.indexOf('\n}',start);let part=s.slice(start,end);let d={};for(let m of part.matchAll(/([A-Za-z]\w*)\s*:\s*("(?:\\.|[^"\\])*")/g)){d[m[1]]=JSON.parse(m[2]);}out[lang]=d;}return out;}
function renderPage(source,lang,page,dict){
 const paths={ar:{home:'/',contact:'/contact.html'},fr:{home:'/fr.html',contact:'/contact-fr.html'},en:{home:'/en.html',contact:'/contact-en.html'}};
 const meta={ar:{home:['تصميم مواقع إلكترونية في الجزائر | Websites Craft','تصميم وتطوير مواقع الشركات والمتاجر الإلكترونية وصفحات الهبوط في الجزائر مع WEBSITES CRAFT.'],contact:['تواصل معنا لتصميم موقع في الجزائر | Websites Craft','تواصل مع WEBSITES CRAFT لمناقشة مشروع تصميم موقع أو متجر إلكتروني في الجزائر وطلب عرض سعر مناسب.']},fr:{home:['Création de sites web en Algérie | Websites Craft','WEBSITES CRAFT conçoit des sites vitrines, boutiques en ligne et landing pages sur mesure en Algérie.'],contact:['Contact et devis web en Algérie | Websites Craft','Contactez WEBSITES CRAFT pour discuter de votre site web ou boutique en ligne et demander un devis.']},en:{home:['Web Design in Algeria | Websites Craft','WEBSITES CRAFT designs business websites, online stores and landing pages tailored to projects in Algeria.'],contact:['Contact and Web Design Quotes | Websites Craft','Contact WEBSITES CRAFT to discuss your website or online store project in Algeria and request a quote.']}};
 const base='https://websites-craft.vercel.app';
 let html=source.replace(/<html\b[^>]*>/i,`<html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">`);
 const token=/<([a-z][\w-]*)\b[^>]*\bdata-i18n="([\w]+)"[^>]*>/gi; let match, edits=[];
 while((match=token.exec(html))){if(typeof dict[match[2]]!=='string')continue;const tag=match[1];const tags=new RegExp(`<\\/?${tag}\\b[^>]*>`,'gi');tags.lastIndex=token.lastIndex;let depth=1,t;while((t=tags.exec(html))){if(t[0][1]==='/')depth--;else depth++;if(!depth){edits.push([token.lastIndex,t.index,dict[match[2]]]);break;}}}
 for(const [start,end,value] of edits.sort((a,b)=>b[0]-a[0]))html=html.slice(0,start)+value+html.slice(end);
 html=html.replace(/\b(href|src)="(assets\/|css\/|js\/)/g,'$1="/$2').replace(/href="contact\.html([?#][^"]*)?"/g,(_,tail='')=>`href="${paths[lang].contact}${tail}"`).replace(/href="index\.html([?#][^"]*)?"/g,(_,tail='')=>`href="${paths[lang].home}${tail}"`);
 html=html.replace(/<title>[\s\S]*?<\/title>/gi,'').replace(/<meta\s+(?:name="description"|property="og:(?:title|description|url)")[^>]*>/gi,'').replace(/<link\s+rel="canonical"[^>]*>/gi,'');
 const [title,description]=meta[lang][page];const escape=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 const alternates=Object.keys(paths).map(l=>`<link rel="alternate" hreflang="${l}" href="${base}${paths[l][page]}">`).join('\n')+`\n<link rel="alternate" hreflang="x-default" href="${base}${paths.ar[page]}">`;
 const head=`<title>${escape(title)}</title>\n<meta name="description" content="${escape(description)}">\n<meta property="og:title" content="${escape(title)}">\n<meta property="og:description" content="${escape(description)}">\n<meta property="og:url" content="${base}${paths[lang][page]}">\n<link rel="canonical" href="${base}${paths[lang][page]}">\n${alternates}`;
 const routeScript=`<script>document.addEventListener('change',function(e){if(e.target.id!=='languageSelect')return;const routes=${JSON.stringify(paths)};const route=routes[e.target.value];if(!route)return;e.stopImmediatePropagation();location.href=route['${page}']+location.search+location.hash;},true);</script>`;
 return html.replace(/<\/head>/i,head+'\n'+routeScript+'\n</head>');
}
(function runBuild(){
 const fs=require('node:fs'),path=require('node:path'),root=__dirname,out=path.join(root,'dist');
 const read=p=>fs.readFileSync(path.join(root,p),'utf8');
 const write=(p,s)=>{const dest=path.join(out,p);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,s);};
 const dict=parseTranslations(read('js/translations.js'));
 const paths={ar:{home:'index.html',contact:'contact.html'},fr:{home:'fr.html',contact:'contact-fr.html'},en:{home:'en.html',contact:'contact-en.html'}};
 fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
 for(const dir of ['assets','css','js'])fs.cpSync(path.join(root,dir),path.join(out,dir),{recursive:true});
 for(const file of fs.readdirSync(root))if(/^google[\w-]+\.html$/.test(file))fs.copyFileSync(path.join(root,file),path.join(out,file));
 const main=read('js/main.js'),contact=read('js/contact.js');
 const mainPattern=/let savedLanguage = "ar";[\s\S]*?setLanguage\(savedLanguage\);/;
 const contactPattern=/let lang = "ar";[\s\S]*?setLanguage\(lang\);/;
 if(!mainPattern.test(main)||!contactPattern.test(contact))throw Error('Language initialization changed; update build-seo.cjs');
 write('js/main.js',main.replace(mainPattern,'setLanguage(document.documentElement.lang || "ar");'));
 write('js/contact.js',contact.replace(contactPattern,'setLanguage(document.documentElement.lang || "ar");'));
 for(const lang of ['ar','fr','en'])for(const page of ['home','contact']){
  const html=renderPage(read(page==='home'?'index.html':'contact.html'),lang,page,dict[lang]);
  if(!html.includes('hreflang="'+lang+'"'))throw Error('Missing language metadata');
  write(paths[lang][page],html);
 }
 const base='https://websites-craft.vercel.app';
 const urls=['/','/contact.html','/fr.html','/contact-fr.html','/en.html','/contact-en.html'];
 write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(p=>'  <url><loc>'+base+p+'</loc></url>').join('\n')+'\n</urlset>\n');
 write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+base+'/sitemap.xml\n');
 console.log('Built '+urls.length+' pages in dist');
})();
