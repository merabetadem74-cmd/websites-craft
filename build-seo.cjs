'use strict';
function parseTranslations(s){let out={};for(let lang of ['ar','fr','en']){let start=s.indexOf(lang+':{');if(start<0)throw Error('missing '+lang);let end=s.indexOf('\n}',start);let part=s.slice(start,end);let d={};for(let m of part.matchAll(/([A-Za-z]\w*)\s*:\s*("(?:\\.|[^"\\])*")/g)){d[m[1]]=JSON.parse(m[2]);}out[lang]=d;}return out;}
function renderFaq(lang,contactPath){
 const copy={ar:{title:'أسئلة شائعة حول تصميم المواقع',intro:'أجوبة مختصرة تساعدك تختار الخدمة المناسبة لمشروعك.',label:'اطلب عرض سعر',nav:'أسئلة شائعة',items:[['ما الخدمات التي يقدمها WEBSITES CRAFT؟','نصمم ونطور مواقع الشركات والأعمال، والمتاجر الإلكترونية، وصفحات الهبوط، والمواقع المخصصة حسب احتياجات المشروع.'],['كم يكلف تصميم موقع إلكتروني في الجزائر؟','السعر يتحدد حسب نوع الموقع وعدد الصفحات والوظائف المطلوبة. تواصل معنا واشرح مشروعك للحصول على عرض سعر مناسب.'],['كم يستغرق إنجاز الموقع؟','المدة تعتمد على حجم المشروع والوظائف والمحتوى المتوفر. نحدد الجدول المناسب بعد مناقشة التفاصيل.'],['كيف أطلب تصميم موقع؟','اختار طريقة التواصل من صفحة التواصل، وابعث نوع الموقع الذي تحتاجه وفكرة عن نشاطك والوظائف المطلوبة لنناقش المشروع.'],['هل تكون المواقع متوافقة مع الهاتف؟','نصمم واجهات مرنة تتكيف مع الهاتف واللوحي والكمبيوتر لتسهيل استخدام الموقع على الشاشات المختلفة.'],['ما الفرق بين صفحة الهبوط والمتجر الإلكتروني؟','صفحة الهبوط تركز على هدف محدد مثل التعريف بعرض أو جمع طلبات التواصل. المتجر يعرض المنتجات ويساعد الزبون على تصفحها وطلبها.']]},fr:{title:'Questions fréquentes sur la création de sites web',intro:'Des réponses courtes pour choisir la solution adaptée à votre projet.',label:'Demander un devis',nav:'Questions fréquentes',items:[['Quels services propose WEBSITES CRAFT ?','Nous concevons des sites vitrines, des boutiques en ligne, des landing pages et des sites sur mesure selon les besoins du projet.'],['Quel est le prix d’un site web en Algérie ?','Le prix dépend du type de site, du nombre de pages et des fonctionnalités souhaitées. Contactez-nous avec les détails de votre projet pour demander un devis.'],['Combien de temps faut-il pour créer un site ?','Le délai dépend de la taille du projet, des fonctionnalités et du contenu disponible. Le calendrier se définit après discussion des besoins.'],['Comment commander un site web ?','Choisissez un moyen de contact et envoyez le type de site souhaité, une présentation de votre activité et les fonctionnalités nécessaires.'],['Les sites sont-ils adaptés aux mobiles ?','Nous concevons des interfaces adaptables aux téléphones, tablettes et ordinateurs pour faciliter la navigation sur différents écrans.'],['Quelle différence entre une landing page et une boutique en ligne ?','Une landing page se concentre sur un objectif, comme présenter une offre ou recevoir des demandes. Une boutique présente des produits que les clients peuvent parcourir et commander.']]},en:{title:'Frequently asked questions about web design',intro:'Short answers to help you choose the right solution for your project.',label:'Request a quote',nav:'FAQs',items:[['What services does WEBSITES CRAFT offer?','We design and develop business websites, online stores, landing pages and custom websites tailored to project needs.'],['How much does a website cost in Algeria?','The price depends on the type of site, number of pages and required features. Contact us with your project details to request a quote.'],['How long does it take to build a website?','The timeline depends on the project size, features and available content. We discuss a suitable schedule once the requirements are clear.'],['How can I order a website?','Choose a contact method and send the type of website you need, a brief description of your business and the features you want.'],['Are the websites mobile-friendly?','We design flexible interfaces that adapt to phones, tablets and computers so visitors can navigate on different screen sizes.'],['What is the difference between a landing page and an online store?','A landing page focuses on one goal, such as presenting an offer or collecting inquiries. An online store lets visitors browse products and place orders.']]}};
 const c=copy[lang];return `<section class="section faq-section" id="faq" aria-labelledby="faq-title"><div class="container"><div class="section-heading"><div><h2 id="faq-title">${c.title}</h2></div><p>${c.intro}</p></div><div class="faq-grid">${c.items.map(([q,a])=>`<article class="faq-item"><h3>${q}</h3><p>${a}</p></article>`).join('')}</div><a class="text-link" href="${contactPath}">${c.label} ↗</a></div></section>`;
}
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
 let headExtra='';
 const routeScript=`<script>document.addEventListener('change',function(e){if(e.target.id!=='languageSelect')return;const routes=${JSON.stringify(paths)};const route=routes[e.target.value];if(!route)return;e.stopImmediatePropagation();location.href=route['${page}']+location.search+location.hash;},true);</script>`;
 if(page==='home'){
  const faq=renderFaq(lang,paths[lang].contact);
  const marker='<section class="section contact-section"';
  if(!html.includes(marker))throw Error('Contact section not found');
  html=html.replace(marker,()=>faq+'\n    '+marker);
  const navLabels={ar:'أسئلة شائعة',fr:'Questions fréquentes',en:'FAQs'};
  html=html.replace('<a href="#contact" data-i18n="navContact">',()=>'<a href="#faq">'+navLabels[lang]+'</a><a href="#contact" data-i18n="navContact">');
  headExtra='<style>.faq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px}.faq-item{border-top:1px solid var(--line);padding:22px 0}.faq-item h3{font-size:18px;line-height:1.6;margin:0 0 8px}.faq-item p{color:var(--muted);font-size:15px;line-height:1.9;margin:0}.faq-section .text-link{display:inline-block;margin-top:20px}@media(max-width:700px){.faq-grid{grid-template-columns:1fr}}</style>';
 }
 return html.replace(/<\/head>/i,()=>head+headExtra+'\n'+routeScript+'\n</head>');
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
