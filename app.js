"use strict";
const chapters=[
 {n:"०१",title:"दुरा जाति र भाषाको परिचय",sub:"समाज, संस्कृति र भाषिक अवस्था",pdf:18},
 {n:"०२",title:"वर्ण व्यवस्था",sub:"व्यञ्जन, स्वर र ध्वनि प्रणाली",pdf:33},
 {n:"०३",title:"नामिक पद",sub:"लिङ्ग, वचन, कारक र नामयोगी",pdf:52},
 {n:"०४",title:"सर्वनाम",sub:"सर्वनामका प्रकार",pdf:79},
 {n:"०५",title:"विशेषण",sub:"विशेषणको वर्गीकरण",pdf:84},
 {n:"०६",title:"क्रियापद",sub:"काल, पक्ष, भाव र भावकत्व",pdf:94},
 {n:"०७",title:"क्रियाविशेषण",sub:"अर्थगत तथा बनोटगत वर्गीकरण",pdf:114},
 {n:"०८",title:"वाक्य संरचना",sub:"वाक्यका प्रकार र संरचना",pdf:126},
 {n:"०९",title:"उपसंहार",sub:"निष्कर्ष, सुझाव र सन्दर्भ",pdf:144}
];
const ranges=["001-025","026-050","051-075","076-100","101-125","126-150","151-175","176-178"];
const $=id=>document.getElementById(id);
const fmt=n=>String(n).replace(/\d/g,d=>"०१२३४५६७८९"[d]);
let pages=[],current=0,activeChapter=-1,fontSize=16,loading=false;
function setLoading(value){loading=value;$("retryLoad").disabled=value;$("retryLoad").textContent=value?"लोड हुँदैछ…":"पुनः प्रयास गर्नुहोस्";}
async function load(){
 if(loading)return;setLoading(true);$("loadError").hidden=true;$("pageText").textContent="पुस्तकको सामग्री लोड हुँदैछ…";
 try{
  const sets=await Promise.all(ranges.map(async range=>{
   const url=new URL("./public/data/pages-"+range+".json",document.baseURI);
   const response=await fetch(url,{cache:"no-cache"});
   if(!response.ok)throw new Error("डेटा फाइल भेटिएन: "+range+" (HTTP "+response.status+")");
   const data=await response.json();
   if(!Array.isArray(data))throw new Error("डेटा फाइलको ढाँचा मिलेन: "+range);
   return data;
  }));
  const merged=sets.flat();
  const seen=new Set();
  pages=merged.filter(p=>Number.isInteger(p.pdfPage)&&typeof p.text==="string"&&!seen.has(p.pdfPage)&&seen.add(p.pdfPage)).sort((a,b)=>a.pdfPage-b.pdfPage);
  if(!pages.length)throw new Error("पुस्तकका पृष्ठहरू खाली छन्।");
  $("pageCount").textContent=fmt(pages.length);$("pageTotal").textContent="/ "+fmt(178);$("pageInput").max=178;
  renderNav();
  const requested=Number(location.hash.match(/page-(\d+)/)?.[1])||18;
  showPage(findPageIndex(requested));
 }catch(error){
  console.error("Book data loading failed:",error);
  $("pageText").textContent="पुस्तक सामग्री हाल देखाउन सकिएन।";
  $("errorDetail").textContent=error.message+"। इन्टरनेट जडान वा GitHub Pages मा data फाइलको स्थान जाँचेर पुनः प्रयास गर्नुहोस्।";
  $("loadError").hidden=false;
 }finally{setLoading(false);}
}
function findPageIndex(pageNumber){let i=pages.findIndex(p=>p.pdfPage>=pageNumber);return i<0?pages.length-1:Math.max(0,i);}
function chapterForPage(page){let found=-1;chapters.forEach((c,i)=>{if(page>=c.pdf)found=i;});return found;}
function renderNav(){
 $("chapterNav").innerHTML=chapters.map((c,i)=>'<button class="chapter-link" type="button" data-chapter="'+i+'" aria-current="false"><span class="chapter-num">'+c.n+'</span><span><b>'+c.title+'</b><small>'+c.sub+'</small></span></button>').join("");
 $("chapterNav").querySelectorAll(".chapter-link").forEach(button=>button.addEventListener("click",()=>{
  const i=Number(button.dataset.chapter);activeChapter=i;$("searchResults").hidden=true;$("searchInput").value="";
  showPage(findPageIndex(chapters[i].pdf));
 }));
}
function updateNav(){
 const detected=activeChapter>=0?activeChapter:chapterForPage(pages[current].pdfPage);
 $("chapterNav").querySelectorAll(".chapter-link").forEach((button,i)=>{
  const active=i===detected;button.classList.toggle("active",active);button.setAttribute("aria-current",active?"page":"false");
 });
}
function showPage(index){
 if(!pages.length)return;
 current=Math.max(0,Math.min(index,pages.length-1));const page=pages[current];
 $("pageText").textContent=page.text||"यस पृष्ठमा निकालिएको पाठ उपलब्ध छैन।";
 $("pageInput").value=page.pdfPage;$("pageLabel").textContent="PDF पृष्ठ "+fmt(page.pdfPage);$("pageFooter").textContent=fmt(page.pdfPage);
 $("readingProgress").textContent=fmt(current+1)+" / "+fmt(pages.length)+" उपलब्ध पाठ पृष्ठ";
 $("prevPage").disabled=$("prevBottom").disabled=current===0;$("nextPage").disabled=$("nextBottom").disabled=current===pages.length-1;
 if(activeChapter<0)activeChapter=chapterForPage(page.pdfPage);
 const chapter=chapterForPage(page.pdfPage);
 $("readerHeading").textContent=chapter>=0?chapters[chapter].title:"मूल पुस्तक अध्ययन";
 $("crumb").textContent=chapter>=0?chapters[chapter].title:"पुस्तकका पृष्ठहरू";
 updateNav();history.replaceState(null,"","#page-"+page.pdfPage);
}
function move(delta){showPage(current+delta);}
function escapeHtml(value){return value.replace(/[&<>"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[char]));}
function search(query){
 const q=query.trim().toLocaleLowerCase("ne");const panel=$("searchResults");
 if(!q){panel.hidden=true;$("searchStatus").textContent="";return;}
 const hits=[];
 pages.forEach((page,index)=>{const text=page.text.toLocaleLowerCase("ne");const at=text.indexOf(q);if(at>=0)hits.push({index,page:page.pdfPage,text:page.text.slice(Math.max(0,at-110),Math.min(text.length,at+230)).replace(/\s+/g," ")});});
 $("searchStatus").textContent=hits.length?fmt(hits.length)+" पृष्ठमा भेटियो":"कुनै नतिजा भेटिएन";
 panel.hidden=false;panel.innerHTML="<h3>खोज नतिजा · "+fmt(hits.length)+"</h3>"+(hits.length?hits.map(hit=>'<button class="result-item" type="button" data-index="'+hit.index+'"><b>पृष्ठ '+fmt(hit.page)+'</b><small>मूल पुस्तक</small><p>'+escapeHtml(hit.text)+'</p></button>').join(""):'<p class="no-results">अर्को शब्द वा हिज्जे प्रयोग गरेर खोज्नुहोस्।</p>');
 panel.querySelectorAll(".result-item").forEach(button=>button.addEventListener("click",()=>{activeChapter=-1;showPage(Number(button.dataset.index));panel.hidden=true;$("pageSheet").scrollIntoView({behavior:"smooth",block:"start"});}));
}
$("prevPage").addEventListener("click",()=>move(-1));$("prevBottom").addEventListener("click",()=>move(-1));
$("nextPage").addEventListener("click",()=>move(1));$("nextBottom").addEventListener("click",()=>move(1));
$("pageInput").addEventListener("change",event=>{const n=Number(event.target.value);if(!Number.isFinite(n)||n<1||n>178){event.target.value=pages[current]?.pdfPage||18;return;}activeChapter=-1;showPage(findPageIndex(n));});
$("searchInput").addEventListener("input",event=>search(event.target.value));
$("retryLoad").addEventListener("click",load);
$("themeToggle").addEventListener("click",()=>{const dark=document.body.classList.toggle("dark");$("themeToggle").setAttribute("aria-pressed",String(dark));$("themeToggle").setAttribute("aria-label",dark?"उज्यालो रङको मोड खोल्नुहोस्":"गाढा रङको मोड खोल्नुहोस्");});
$("fontUp").addEventListener("click",()=>{fontSize=Math.min(24,fontSize+1);$("pageText").style.fontSize=fontSize+"px";});
$("fontDown").addEventListener("click",()=>{fontSize=Math.max(13,fontSize-1);$("pageText").style.fontSize=fontSize+"px";});
document.addEventListener("keydown",event=>{
 if(event.target.matches("input,textarea,button,a"))return;
 if(event.key==="ArrowRight"&&pages.length)move(1);
 if(event.key==="ArrowLeft"&&pages.length)move(-1);
 if(event.key==="/"){event.preventDefault();$("searchInput").focus();}
});
load();