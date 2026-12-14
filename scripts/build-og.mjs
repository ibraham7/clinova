// Renders the 1200x630 link-preview images (public/og/clinova-<lang>.png) used by WhatsApp, Facebook, LinkedIn, X.
// Usage: node scripts/build-og.mjs   (needs playwright + network once, to fetch the two Google fonts into /tmp/og-fonts)
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { mkdirSync, existsSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fontDir = "/tmp/og-fonts";
const fonts = {
    "arabic-500.ttf": "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPO_9CT.ttf",
    "arabic-700.ttf": "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YOG-dCT.ttf",
    "jakarta-500.ttf": "https://fonts.gstatic.com/s/plusjakartasans/v12/LDIbaomQNQcsA88c7O9yZ4KMCoOg4IA6-91aHEjcWuA_m07NSg.ttf",
    "jakarta-800.ttf": "https://fonts.gstatic.com/s/plusjakartasans/v12/LDIbaomQNQcsA88c7O9yZ4KMCoOg4IA6-91aHEjcWuA_KUnNSg.ttf",
};
mkdirSync(fontDir, { recursive: true });
for (const [name, url] of Object.entries(fonts)) {
    const file = path.join(fontDir, name);
    if (!existsSync(file)) writeFileSync(file, Buffer.from(await (await fetch(url)).arrayBuffer()));
}
const b64 = (f) => readFileSync(path.join(fontDir, f)).toString("base64");
const logo = readFileSync(path.join(root, "public/logo/logo.png")).toString("base64");

const content = {
    ar: {
        dir: "rtl", family: "'AR'",
        kicker: "للعيادات والمراكز الطبية",
        title: ["املأ جدول عيادتك", "بمرضى جدد كل شهر"],
        sub: "تسويق + CRM + رد واتساب 24/7 + حجز ومتابعة، كله في نظام واحد",
        chips: ["CRM للمرضى", "واتساب 24/7", "حجز تلقائي", "متابعة وتذكير"],
        cta: "احجز عرضًا مجانيًا",
        stats: [["24/7", "رد فوري"], ["٤", "لغات في الموقع"], ["١", "نظام واحد"]],
    },
    en: {
        dir: "ltr", family: "'LA'",
        kicker: "FOR CLINICS & MEDICAL CENTERS",
        title: ["Fill your clinic's calendar", "with new patients"],
        sub: "Marketing + CRM + 24/7 WhatsApp replies + booking and follow-up, in one system",
        chips: ["Patient CRM", "WhatsApp 24/7", "Auto booking", "Follow-up & reminders"],
        cta: "Book a free demo",
        stats: [["24/7", "Instant replies"], ["4", "Languages"], ["1", "Single system"]],
    },
    tr: {
        dir: "ltr", family: "'LA'",
        kicker: "KLİNİKLER VE TIP MERKEZLERİ İÇİN",
        title: ["Kliniğinizin takvimini", "yeni hastalarla doldurun"],
        sub: "Pazarlama + CRM + 7/24 WhatsApp yanıtı + randevu ve takip, tek sistemde",
        chips: ["Hasta CRM'i", "WhatsApp 7/24", "Otomatik randevu", "Takip ve hatırlatma"],
        cta: "Ücretsiz demo alın",
        stats: [["7/24", "Anında yanıt"], ["4", "Dil desteği"], ["1", "Tek sistem"]],
    },
    fr: {
        dir: "ltr", family: "'LA'",
        kicker: "POUR CLINIQUES ET CENTRES MÉDICAUX",
        title: ["Remplissez l'agenda", "de votre clinique"],
        sub: "Marketing + CRM + réponses WhatsApp 24/7 + rendez-vous et suivi, en un seul système",
        chips: ["CRM patients", "WhatsApp 24/7", "Réservation auto", "Suivi et rappels"],
        cta: "Démo gratuite",
        stats: [["24/7", "Réponse rapide"], ["4", "Langues"], ["1", "Un seul système"]],
    },
};

function html(c) {
    const rtl = c.dir === "rtl";
    const size = rtl ? 64 : 58;
    return `<!doctype html><html dir="${c.dir}"><head><meta charset="utf-8"><style>
@font-face{font-family:AR;font-weight:500;src:url(data:font/ttf;base64,${b64("arabic-500.ttf")})}
@font-face{font-family:AR;font-weight:700;src:url(data:font/ttf;base64,${b64("arabic-700.ttf")})}
@font-face{font-family:LA;font-weight:500;src:url(data:font/ttf;base64,${b64("jakarta-500.ttf")})}
@font-face{font-family:LA;font-weight:800;src:url(data:font/ttf;base64,${b64("jakarta-800.ttf")})}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;font-family:${c.family};color:#fff;position:relative;
 background:radial-gradient(900px 520px at ${rtl ? "85%" : "15%"} 0%,#2c4a9a 0%,rgba(44,74,154,0) 70%),radial-gradient(700px 500px at ${rtl ? "0%" : "100%"} 100%,#1c6f8f55 0%,transparent 70%),linear-gradient(135deg,#0a1226 0%,#0c1a3a 55%,#0a1226 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(180deg,transparent,#000 40%,transparent)}
.wrap{position:absolute;inset:0;padding:48px 64px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between}
.logo{height:56px}
.kicker{font-size:19px;font-weight:700;letter-spacing:${rtl ? "0" : "1.5px"};color:#9db8ff;background:rgba(120,160,255,.14);border:1px solid rgba(157,184,255,.35);padding:9px 20px;border-radius:99px}
h1{margin-top:46px;font-size:${size}px;line-height:1.22;font-weight:${rtl ? 700 : 800};letter-spacing:${rtl ? "0" : "-1px"};max-width:760px}
h1 span{background:linear-gradient(90deg,#7fb0ff,#4cd6c2);-webkit-background-clip:text;color:transparent}
.sub{margin-top:20px;font-size:25px;line-height:1.5;color:#c3d0ee;max-width:700px;font-weight:500}
.chips{margin-top:auto;display:flex;gap:10px;flex-wrap:wrap;max-width:660px}
.chip{display:flex;align-items:center;gap:9px;font-size:19px;font-weight:500;padding:9px 14px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}
.chip i{width:9px;height:9px;border-radius:50%;background:#4cd6c2;box-shadow:0 0 10px #4cd6c2}
.cta{position:absolute;bottom:48px;${rtl ? "left" : "right"}:64px;display:flex;flex-direction:column;align-items:${rtl ? "flex-start" : "flex-end"};gap:10px}
.btn{font-size:26px;font-weight:${rtl ? 700 : 800};padding:16px 32px;border-radius:16px;background:linear-gradient(90deg,#4f86ff,#3fd0c0);color:#06122b;box-shadow:0 10px 30px rgba(79,134,255,.45)}
.dom{font-family:'LA';font-size:20px;color:#8fa3cc;direction:ltr}
.card{position:absolute;top:128px;${rtl ? "left" : "right"}:64px;width:300px;padding:22px;border-radius:22px;background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.2);box-shadow:0 20px 50px rgba(0,0,0,.35);backdrop-filter:blur(6px)}
.row{display:flex;align-items:baseline;justify-content:space-between;padding:13px 0;border-bottom:1px solid rgba(255,255,255,.12)}
.row:last-child{border:0}
.row b{font-family:'LA';font-size:36px;font-weight:800;color:#fff;direction:ltr}
.row span{font-size:19px;color:#b9c8ea}
.bars{display:flex;align-items:flex-end;gap:8px;height:70px;margin-bottom:10px}
.bars u{flex:1;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,#6fa2ff,#3fd0c0)}
</style></head><body><div class="grid"></div>
<div class="wrap">
 <div class="top"><img class="logo" src="data:image/png;base64,${logo}"><div class="kicker">${c.kicker}</div></div>
 <h1>${c.title[0]}<br><span>${c.title[1]}</span></h1>
 <div class="sub">${c.sub}</div>
 <div class="chips">${c.chips.map((x) => `<div class="chip"><i></i>${x}</div>`).join("")}</div>
</div>
<div class="card"><div class="bars">${[30, 42, 38, 55, 62, 78, 100].map((h) => `<u style="height:${h}%"></u>`).join("")}</div>${c.stats.map(([n, l]) => `<div class="row"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
<div class="cta"><div class="btn">${c.cta}</div><div class="dom">clinova.novanoai.online</div></div>
</body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, c] of Object.entries(content)) {
    await page.setContent(html(c), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(root, `public/og/clinova-${lang}.png`);
    const jpg = path.join(root, `public/og/clinova-${lang}.jpg`);
    await page.screenshot({ path: jpg, type: "jpeg", quality: 90 });
    await page.screenshot({ path: out, type: "png" });
    // WhatsApp skips preview images over ~300 KB: palette-quantize with dithering (python3 + Pillow).
    execFileSync("python3", ["-c", "import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGB').quantize(256,dither=Image.FLOYDSTEINBERG);im.save(sys.argv[1],optimize=True)", out]);
    console.log(lang, Math.round(statSync(out).size / 1024) + " KB png,", Math.round(statSync(jpg).size / 1024) + " KB jpg");
}
await browser.close();
