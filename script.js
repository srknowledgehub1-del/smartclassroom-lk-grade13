/* =========================================================
   EDIT ALL PAGE AND SOCIAL LINKS HERE
   Internal pages: use filenames such as "index.html".
   WhatsApp: https://wa.me/94XXXXXXXXX (country code, no +).
   Telegram: https://t.me/YOUR_CHANNEL.
   ========================================================= */
const PAGE_LINKS={
 home:"index.html",contact:"contact.html",search:"search.html",
 whatsapp:"https://wa.me/94XXXXXXXXX",telegram:"https://t.me/YOUR_CHANNEL",
 physicalScience:"https://physicalscience.smartclassroom-lk-com.workers.dev",
 bioScience:"https://bio-science.smartclassroom-lk-com.workers.dev",
 commerce:"grade-12-commerce.html",
 engineeringTechnology:"grade-12-engineering-technology.html",
 bioSystemsTechnology:"grade-12-bio-systems-technology.html",
 arts:"grade-12-arts.html"
};
/* =========================================================
   ADD AD IMAGES AND CLICK-THROUGH LINKS HERE
   image = image path, e.g. "images/ad1.jpg"
   link = destination opened when the advert is clicked
   ========================================================= */
const ADVERTISEMENTS=[
 // {title:"Advertisement 1",image:"images/ad1.jpg",link:"https://example.com"},
 // {title:"Advertisement 2",image:"images/ad2.jpg",link:"https://example.org"}
];
const assign=(id,url)=>{const el=document.getElementById(id);if(el&&url)el.href=url;};
assign("brandHome",PAGE_LINKS.home);assign("homeLink",PAGE_LINKS.home);assign("footerHomeLink",PAGE_LINKS.home);
assign("contactLink",PAGE_LINKS.contact);assign("footerContactLink",PAGE_LINKS.contact);
assign("whatsappButton",PAGE_LINKS.whatsapp);assign("telegramButton",PAGE_LINKS.telegram);
const subjects={physicalScienceLink:"physicalScience",bioScienceLink:"bioScience",commerceLink:"commerce",engineeringTechLink:"engineeringTechnology",bioSystemsTechLink:"bioSystemsTechnology",artsLink:"arts"};
Object.entries(subjects).forEach(([id,key])=>assign(id,PAGE_LINKS[key]));
const ads=document.getElementById("adsGrid");
if(!ADVERTISEMENTS.length){const empty=document.createElement("div");empty.className="empty";empty.textContent="Add advertisement images and links in the ADVERTISEMENTS section of this HTML file.";ads.appendChild(empty)}
else ADVERTISEMENTS.forEach(ad=>{const a=document.createElement("a");a.className="ad";a.href=ad.link||"#";a.target="_blank";a.rel="noopener";const img=document.createElement("img");img.src=ad.image;img.alt=ad.title||"Advertisement";img.loading="lazy";const caption=document.createElement("span");caption.textContent=ad.title||"Advertisement";a.append(img,caption);ads.appendChild(a)});
let lang="en";const langBtn=document.getElementById("languageToggle");
function setLanguage(value){lang=value;document.documentElement.lang=value;document.querySelectorAll("[data-en][data-si]").forEach(el=>el.textContent=el.getAttribute("data-"+value));document.querySelectorAll("[data-placeholder-en][data-placeholder-si]").forEach(el=>{el.placeholder=el.getAttribute("data-placeholder-"+value);el.setAttribute("aria-label",el.placeholder)});langBtn.textContent=value==="en"?"සිංහල":"English"}
langBtn.addEventListener("click",()=>setLanguage(lang==="en"?"si":"en"));setLanguage("en");
document.getElementById("siteSearch").addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("searchInput").value.trim();if(!q){document.getElementById("searchInput").focus();return}if(!PAGE_LINKS.search){alert("Add your search page URL in PAGE_LINKS.");return}location.href=PAGE_LINKS.search+"?q="+encodeURIComponent(q)});
