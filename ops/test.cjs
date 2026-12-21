#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://blackpirat888.github.io/LotKit";
const LANGS = [
  { code: "en", htmlLang: "en", hreflang: "en", prefix: "" },
  { code: "ru", htmlLang: "ru", hreflang: "ru", prefix: "ru/" },
  { code: "de", htmlLang: "de", hreflang: "de", prefix: "de/" },
  { code: "es", htmlLang: "es", hreflang: "es", prefix: "es/" },
  { code: "zh", htmlLang: "zh-Hans", hreflang: "zh-Hans", prefix: "zh/" },
  { code: "ja", htmlLang: "ja", hreflang: "ja", prefix: "ja/" },
  { code: "ko", htmlLang: "ko", hreflang: "ko", prefix: "ko/" },
];

let passed = 0;
let failed = 0;

function check(label, cond, detail) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error("FAIL:", label, detail || "");
  }
}

function validateHtmlPage(relFile, expectedLang, expectedCanonical, expectHreflangCount) {
  const full = path.join(ROOT, relFile);
  check(`${relFile} exists`, fs.existsSync(full));
  if (!fs.existsSync(full)) return;
  const src = fs.readFileSync(full, "utf8");

  check(`${relFile} starts with <!DOCTYPE html>`, src.trimStart().startsWith("<!DOCTYPE html>"));
  check(`${relFile} html lang="${expectedLang}"`, src.includes(`<html lang="${expectedLang}">`));
  check(`${relFile} self-referencing canonical`, src.includes(`<link rel="canonical" href="${expectedCanonical}" />`));
  check(`${relFile} zero hardcoded project counts`, !/All\s+\d+\s+Colibri|Все\s+проекты\s*·\s*\d+|Все\s+\d+\s+проект/i.test(src));

  const hreflangMatches = src.match(/rel="alternate"\s+hreflang="/g) || [];
  check(`${relFile} hreflang count == ${expectHreflangCount}`, hreflangMatches.length === expectHreflangCount, `got ${hreflangMatches.length}`);

  // Validate all JSON-LD blocks
  const ldRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  let ldCount = 0;
  while ((m = ldRegex.exec(src)) !== null) {
    ldCount++;
    try {
      JSON.parse(m[1]);
      check(`${relFile} JSON-LD #${ldCount} valid JSON`, true);
    } catch (err) {
      check(`${relFile} JSON-LD #${ldCount} valid JSON`, false, err.message);
    }
  }
  if (expectHreflangCount > 0) {
    check(`${relFile} has >=1 JSON-LD block`, ldCount >= 1);
  }

  // Validate all inline JS scripts via vm.Script
  const jsRegex = /<script>([\s\S]*?)<\/script>/g;
  let jm;
  let jsIdx = 0;
  while ((jm = jsRegex.exec(src)) !== null) {
    jsIdx++;
    try {
      new vm.Script(jm[1], { filename: `${relFile}#script${jsIdx}` });
      check(`${relFile} inline JS #${jsIdx} compiles cleanly`, true);
    } catch (err) {
      check(`${relFile} inline JS #${jsIdx} compiles cleanly`, false, err.message);
    }
  }

  // Verify local relative href links resolve to real files/folders
  const hrefRegex = /href="([^"]+)"/g;
  let hm;
  while ((hm = hrefRegex.exec(src)) !== null) {
    const raw = hm[1];
    if (
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("data:") ||
      raw.startsWith("#")
    ) {
      continue;
    }
    const cleanRel = raw.split("#")[0].split("?")[0];
    if (!cleanRel) continue;
    const targetDirOrFile = path.resolve(path.dirname(full), cleanRel);
    const exists =
      fs.existsSync(targetDirOrFile) ||
      fs.existsSync(path.join(targetDirOrFile, "index.html"));
    check(`${relFile} link resolves: ${raw}`, exists, targetDirOrFile);
  }
}

for (const l of LANGS) {
  const landFile = `${l.prefix}index.html`;
  validateHtmlPage(landFile, l.htmlLang, `${BASE}/${l.prefix}`, 8);

  const guideFile = `${l.prefix}remove-gps-listing-photos/index.html`;
  validateHtmlPage(guideFile, l.htmlLang, `${BASE}/${l.prefix}remove-gps-listing-photos/`, 8);
}

validateHtmlPage("get/index.html", "en", `${BASE}/get/`, 0);

// Check README, sitemap, robots, llms.txt, og-cover.png
check("assets/og-cover.png preserved", fs.existsSync(path.join(ROOT, "assets/og-cover.png")));
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
check("README first badge is OFFICIAL_SITE-LOTKIT_STUDIO", readme.indexOf("OFFICIAL_SITE-LOTKIT_STUDIO") < readme.indexOf("SELLER_GUIDE-REMOVE_GPS"));
check("README preserves ./assets/og-cover.png", readme.includes("./assets/og-cover.png"));
check("README links all 7 locales", ["/ru/", "/de/", "/es/", "/zh/", "/ja/", "/ko/"].every((p) => readme.includes(p)));

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
check("sitemap has 15 <loc> entries", (sitemap.match(/<loc>/g) || []).length === 15);
check("sitemap has zh-Hans hreflang", sitemap.includes('hreflang="zh-Hans"'));

const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
check("robots has Sitemap URL", robots.includes(`Sitemap: ${BASE}/sitemap.xml`));

console.log(`LotKit 7-Language SEO Audit: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
