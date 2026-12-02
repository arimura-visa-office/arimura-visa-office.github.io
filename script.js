/* ==================== 1. モバイルメニュー制御 ==================== */
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

/* ==================== 2. 日英バイリンガル辞書データ ==================== */
let currentLang = "ja";

const translations = {
  ja: {
    pageTitle: "有村行政書士事務所 | 東京・港区赤坂の入管業務・ビザ申請専門事務所",
    logoSub: "東京・港区赤坂｜在留資格・ビザ申請専門",
    logoSubSp: "東京・港区赤坂｜ビザ申請専門",
    logoMain: "有村行政書士事務所",
    logoMainSp: "有村行政書士事務所",
    navHome: "ホーム",
    navServices: "取扱業務",
    navAbout: "事務所案内",
    navStrengths: "専門分野",
    navMerits: "選ばれる理由",
    navContact: "お問い合わせ",
    navCta: "無料相談予約",
    heroBadge: "IMMIGRATION & VISA SPECIALIST｜AKASAKA, TOKYO",
    heroCta: "ビザ・在留資格の無料相談予約",
    heroBilingualNote: "※ 日本語・英語どちらでも直接ご相談いただけます",
    srv1Tag: "MAIN SERVICE 01｜WORK & STAY VISA",
    srv1Title: "就労ビザ・在留資格認定・更新",
    srv1Desc:
      "技術・人文知識・国際業務、特定技能、企業内転勤、家族滞在などの在留資格認定証明書交付・変更・更新許可申請を、申請取次行政書士が迅速に代行いたします。",
    srv1Target: "個人様・採用企業様",
    srv2Tag: "MAIN SERVICE 02｜BUSINESS & PERMANENT",
    srv2Title: "経営管理ビザ・永住・帰化申請",
    srv2Desc:
      "海外起業家の「経営・管理」ビザや高度専門職の取得をはじめ、審査基準が厳格な永住許可申請・帰化許可申請の理由書作成から書類収集まで一貫支援します。",
    srv2Target: "起業・定住サポート",
    srv3Tag: "SUB SERVICES｜CORPORATE & LEGAL",
    srv3Title: "法人設立・許認可・相続（関連業務）",
    srv3Desc:
      "ビザ取得に伴う株式会社・合同会社の設立手続きをはじめ、各種営業許認可申請、遺言書作成・相続手続きなどの一般法務も幅広く対応いたします。",
    srv3Target: "法務ワンストップ支援",
    srvMore: "ご相談・報酬目安",
    aboutTitle: "港区赤坂から国際ビジネスと<br />多様な共生社会を法務で支える",
    aboutDesc1:
      "有村行政書士事務所は、国際色豊かなビジネス拠点である東京・港区赤坂を中心に、出入国在留管理手続き（ビザ・在留資格申請）を主軸として活動しております。東京出入国在留管理局（品川）へのアクセスにも優れ、急ぎの案件や複雑な個別事情にも機動的に対応可能です。",
    aboutDesc2:
      "入管審査では、単なる書類の形式だけでなく「事業の実態」や「申請理由の説得力」が合否を大きく左右します。代表自身が英語でのコミュニケーションにも対応しておりますので、日本語での手続きに不安がある方も、言葉の壁を感じることなく安心してお話しいただけます。",
    stat1Title: "入管専門",
    stat1Sub: "申請取次行政書士",
    stat2Title: "港区赤坂",
    stat2Sub: "東京入管へ好アクセス",
    stat3Title: "JP / EN",
    stat3Sub: "日英バイリンガル対応",
    stat4Title: "24h以内",
    stat4Sub: "初回お問い合わせ返信",
    chooseTitle: "入管業務および関連法務のご案内",
    chooseSub: "SPECIALIZED IMMIGRATION & LEGAL SUPPORT",
    slideConsult: "相談する",
    slide1Title: "就労ビザ・外国人材採用支援",
    slide1Desc:
      "技術・人文知識・国際業務や特定技能など、企業の外国人材採用に伴う在留資格の取得・変更・更新を一括サポートします。",
    slide2Title: "経営・管理ビザ＆会社設立",
    slide2Desc:
      "日本での起業・支店開設に向けた定款作成・法人設立登記連携から、事業計画書の策定、経営管理ビザ取得まで一貫対応します。",
    slide3Title: "永住許可・帰化・配偶者ビザ",
    slide3Desc:
      "日本人の配偶者等や定住者ビザ、永住権の取得、法務局への帰化申請など、ご家族のライフステージに寄り添う手続きを支援します。",
    slide4Title: "各種営業許認可・遺言相続",
    slide4Desc:
      "飲食店・古物商・建設業などの営業許認可申請や、遺言書作成・遺産分割協議などの民事法務もあわせてご相談いただけます。",
    merit1: "申請取次による入管出頭免除",
    merit2: "説得力ある理由書・立証資料作成",
    merit3: "英語での直接相談・書類確認に対応",
    merit4: "会社設立・許認可まで一貫支援",
    merit5: "港区赤坂拠点・オンライン全国対応",
    merit6: "明朗な事前見積り・守秘義務徹底",
    emblemText: "申請取次行政書士による<br />確実・誠実なビザサポート",
    footerOfficeName: "有村行政書士事務所",
    footerOfficeInfo:
      "〒107-0052 東京都港区赤坂（赤坂見附駅・赤坂駅 徒歩圏内）<br />主な活動エリア：東京都港区赤坂を中心に都内全域・全国オンライン対応<br />受付時間：平日 9:00〜19:00（土日祝・夜間も事前予約にて対応／英語相談可）",
    footerCol1Title: "入管・ビザ",
    footerCol1Item1: "就労ビザ（技人国・特定技能等）",
    footerCol1Item2: "経営・管理ビザ／高度専門職",
    footerCol1Item3: "永住許可・帰化申請サポート",
    footerCol1Item4: "配偶者ビザ・在留資格更新・変更",
    footerCol2Title: "関連法務",
    footerCol2Item1: "株式会社・合同会社設立支援",
    footerCol2Item2: "各種営業許認可申請代行",
    footerCol2Item3: "遺言書作成・相続手続き支援",
    footerCol2Item4: "事務所概要・プライバシーポリシー",
    footerCol3Title: "無料相談・お問い合わせ",
    footerCol3Item1: "無料相談フォーム（24時間受付）",
    footerCol3Item2: "Zoom・オンライン面談予約",
    footerCol3Item3: "法人様の顧問・継続委託相談",
    footerCol3Item4: "港区赤坂オフィス案内",
    floatingTelLabel: "電話相談",
    floatingMailLabel: "無料相談フォーム",
    copyright: "Copyright © 2026 有村行政書士事務所 All rights reserved.",

        // ▼ translations.ja に追加
    contactBadge: "FREE CONSULTATION &amp; INQUIRY",
    contactTitle: "無料相談・お問い合わせ",
    contactDesc:
      "ビザ・在留資格の取得や更新、法人設立、各種許認可についてお気軽にご相談ください。日本語・英語どちらでも承っております。",
    formNameLabel: "お名前（法人名・ご担当者名）",
    formNamePlaceholder: "例：有村 太郎 / Taro Arimura",
    formEmailLabel: "メールアドレス",
    formPhoneLabel: "お電話番号",
    formPhonePlaceholder: "例：090-1234-5678 / +81-90-1234-5678",
    formRequired: "必須",
    formOptional: "任意",
    formMethodLabel: "ご希望の連絡・面談方法",
    formMethodOpt1: "メールでの返信希望",
    formMethodOpt2: "Zoom・オンライン面談希望",
    formMethodOpt3: "港区赤坂オフィスでの対面相談",
    formMethodOpt4: "お電話での連絡希望",
    formCategoryLabel: "ご相談内容の種別",
    formCatOpt1: "就労ビザ（技術・人文知識・国際業務／特定技能／企業内転勤 等）",
    formCatOpt2: "経営・管理ビザ／高度専門職ビザ",
    formCatOpt3: "永住許可申請・帰化申請",
    formCatOpt4: "配偶者ビザ・家族滞在・在留期間更新・変更",
    formCatOpt5: "法人設立・各種営業許認可・遺言相続（関連法務）",
    formCatOpt6: "その他のお問い合わせ",
    formMessageLabel: "ご相談内容の詳細",
    formMessagePlaceholder:
      "現在の在留資格や在留期限、ご希望の手続き、面談希望日時などをお気軽にご記入ください（英語でのご記入も可能です）。",
    formSubmitBtn: "この内容で無料相談を申し込む",
    formPrivacyNote:
      "※ 行政書士法に基づく守秘義務により、ご相談内容が外部に漏れることは一切ございません。",
    
  },
  en: {
    pageTitle: "Arimura Administrative Scrivener Office | Immigration & Visa Specialist in Akasaka, Tokyo",
    logoSub: "Akasaka, Minato-ku, Tokyo｜Immigration & Visa Law",
    logoSubSp: "Akasaka, Tokyo｜Visa & Immigration",
    logoMain: "Arimura Immigration Law Office",
    logoMainSp: "Arimura Visa Office",
    navHome: "HOME",
    navServices: "SERVICES",
    navAbout: "ABOUT",
    navStrengths: "EXPERTISE",
    navMerits: "WHY US",
    navContact: "CONTACT",
    navCta: "Free Consultation",
    heroBadge: "IMMIGRATION & VISA SPECIALIST｜AKASAKA, TOKYO",
    heroCta: "Book a Free Visa Consultation",
    heroBilingualNote: "* Direct consultations available in both English and Japanese.",
    srv1Tag: "MAIN SERVICE 01｜WORK & STAY VISA",
    srv1Title: "Work Visas, Status Change & Renewal",
    srv1Desc:
      "Certified immigration specialist handling COE applications, status changes, and renewals for Engineer/Specialist in Humanities/International Services, Specified Skilled Worker, Intra-company Transferee, and Dependent visas.",
    srv1Target: "Individuals & Employers",
    srv2Tag: "MAIN SERVICE 02｜BUSINESS & PERMANENT",
    srv2Title: "Business Manager, PR & Naturalization",
    srv2Desc:
      "End-to-end assistance for entrepreneurs seeking Business Manager or Highly Skilled Professional visas, as well as carefully documented Permanent Residency and Naturalization applications.",
    srv2Target: "Founders & Long-Term Residents",
    srv3Tag: "SUB SERVICES｜CORPORATE & LEGAL",
    srv3Title: "Company Setup, Licenses & Inheritance",
    srv3Desc:
      "Alongside visa procedures, we also provide secondary legal support including KK/GK company incorporation, business operating permits, and wills or inheritance documentation.",
    srv3Target: "One-Stop Legal Support",
    srvMore: "Inquire & Fee Guide",
    aboutTitle: "Supporting Global Careers & Lives<br />from Akasaka, Minato-ku, Tokyo",
    aboutDesc1:
      "Based in Akasaka, Minato-ku—one of Tokyo's most international business districts—Arimura Administrative Scrivener Office focuses primarily on Japanese immigration and residency procedures. With convenient access to the Tokyo Regional Immigration Bureau in Shinagawa, we respond swiftly to urgent and complex cases.",
    aboutDesc2:
      "Immigration screening looks beyond mere paperwork to the substance and credibility of your plans. Because our principal scrivener communicates comfortably in English, international clients can discuss their situation directly without language barriers.",
    stat1Title: "Visa Focus",
    stat1Sub: "Certified Immigration Agent",
    stat2Title: "Akasaka",
    stat2Sub: "Easy Access to Tokyo Bureau",
    stat3Title: "JP / EN",
    stat3Sub: "Bilingual Communication",
    stat4Title: "< 24 hrs",
    stat4Sub: "Initial Response Time",
    chooseTitle: "Immigration & Related Legal Services",
    chooseSub: "SPECIALIZED IMMIGRATION & LEGAL SUPPORT",
    slideConsult: "Inquire",
    slide1Title: "Work Visas & Global Hiring Support",
    slide1Desc:
      "Comprehensive visa processing for companies hiring international talent, covering initial COE applications, renewals, and status changes.",
    slide2Title: "Business Manager Visa & Incorporation",
    slide2Desc:
      "Seamless support from articles of incorporation and company registration to business plan drafting and Business Manager visa approval.",
    slide3Title: "Permanent Residency, Naturalization & Spouse",
    slide3Desc:
      "Tailored legal support for Spouse visas, Long-Term Resident status, Permanent Residency applications, and Japanese citizenship.",
    slide4Title: "Operating Licenses & Estate Planning (Sub)",
    slide4Desc:
      "Secondary assistance with restaurant, secondhand dealer, and construction permits, as well as wills and inheritance procedures.",
    merit1: "No Personal Appearance at Immigration",
    merit2: "Persuasive Statements & Evidence",
    merit3: "Direct Consultation in English & Japanese",
    merit4: "Company Setup & Licensing Included",
    merit5: "Akasaka Office & Nationwide Online",
    merit6: "Transparent Fees & Strict Confidentiality",
    emblemText: "Certified Immigration Specialist<br />Reliable & Sincere Visa Support",
    footerOfficeName: "Arimura Administrative Scrivener Office",
    footerOfficeInfo:
      "Akasaka, Minato-ku, Tokyo 107-0052 (Near Akasaka-mitsuke & Akasaka Sta.)<br />Service Area: Minato-ku, Greater Tokyo & Nationwide Online Support<br />Hours: Weekdays 9:00–19:00 (Weekends/Evenings by appointment｜English available)",
    footerCol1Title: "Core Services (Immigration)",
    footerCol1Item1: "Work Visas (Engineer / Humanities / SSW)",
    footerCol1Item2: "Business Manager / Highly Skilled Visa",
    footerCol1Item3: "Permanent Residency & Naturalization",
    footerCol1Item4: "Spouse Visa, Extension & Status Change",
    footerCol2Title: "Sub Services (General Legal)",
    footerCol2Item1: "KK / GK Company Incorporation",
    footerCol2Item2: "Business Operating Permits & Licenses",
    footerCol2Item3: "Wills & Inheritance Documentation",
    footerCol2Item4: "Office Profile & Privacy Policy",
    footerCol3Title: "Consultation & Contact",
    footerCol3Item1: "Free Inquiry Form (24/7)",
    footerCol3Item2: "Zoom / Online Meeting Booking",
    footerCol3Item3: "Corporate Retainer & HR Support",
    footerCol3Item4: "Akasaka Office Access",
    floatingTelLabel: "Call Us",
    floatingMailLabel: "Inquiry Form",
    copyright: "Copyright © 2026 Arimura Administrative Scrivener Office. All rights reserved.",

// ▼ translations.en に追加
    contactBadge: "FREE CONSULTATION &amp; INQUIRY",
    contactTitle: "Free Consultation &amp; Contact Form",
    contactDesc:
      "Please feel free to reach out regarding Japanese visas, residency status, company incorporation, or business licenses. Inquiries in English or Japanese are welcome.",
    formNameLabel: "Your Name (or Company & Contact Name)",
    formNamePlaceholder: "e.g., John Smith / ABC Corp.",
    formEmailLabel: "Email Address",
    formPhoneLabel: "Phone Number",
    formPhonePlaceholder: "e.g., +81-90-1234-5678",
    formRequired: "Required",
    formOptional: "Optional",
    formMethodLabel: "Preferred Contact / Meeting Method",
    formMethodOpt1: "Reply via Email",
    formMethodOpt2: "Zoom / Online Meeting",
    formMethodOpt3: "In-Person Meeting at Akasaka Office",
    formMethodOpt4: "Phone Call",
    formCategoryLabel: "Inquiry Category",
    formCatOpt1: "Work Visas (Engineer / Humanities / SSW / Intra-company Transferee)",
    formCatOpt2: "Business Manager Visa / Highly Skilled Professional",
    formCatOpt3: "Permanent Residency / Naturalization",
    formCatOpt4: "Spouse Visa / Dependent / Extension or Change of Status",
    formCatOpt5: "Company Incorporation / Operating Licenses / Inheritance (Sub)",
    formCatOpt6: "Other Inquiries",
    formMessageLabel: "Inquiry Details",
    formMessagePlaceholder:
      "Please let us know your current visa status, expiration date, desired procedure, or preferred meeting dates.",
    formSubmitBtn: "Submit Free Consultation Request",
    formPrivacyNote:
      "* All inquiries are handled with strict confidentiality under the Administrative Scrivener Act.",
  },
};

/* ==================== 3. ヒーローメッセージ5種類（日英対応・滑らか切り替え） ==================== */
const heroMessages = {
  ja: [
    {
      title: "日本での挑戦と暮らしを、<br />確かな入管法務で支えます。",
      desc: "東京・港区赤坂を拠点に、就労ビザ・経営管理ビザ・永住許可・帰化申請などの入管業務を専門的にサポートいたします。",
    },
    {
      title: "企業の外国人材採用から、<br />在留資格の更新・変更まで一括対応。",
      desc: "申請取次行政書士が書類作成から東京入管への申請代行まで担い、ご担当者様と申請人様の負担を大幅に軽減します。",
    },
    {
      title: "日本での起業・法人設立と、<br />経営・管理ビザ取得をワンストップ支援。",
      desc: "港区赤坂のビジネス拠点から、会社設立手続き・事業計画書の作成・在留資格認定証明書の取得まで一貫して伴走いたします。",
    },
    {
      title: "日本語でも、英語でも。<br />言葉の壁なく安心してお話しいただけます。",
      desc: "英語での直接対話や書類確認にも対応。複雑な日本の入管手続きも、背景やご希望を丁寧にお伺いしながら進めてまいります。",
    },
    {
      title: "永住許可・帰化申請・配偶者ビザから、<br />許認可や相続などの関連法務まで。",
      desc: "入管業務を主軸に、営業許認可や遺言・相続手続きもあわせて対応可能。まずは初回無料相談でお気軽にご相談ください。",
    },
  ],
  en: [
    {
      title: "Supporting Your Career & Life in Japan<br />with Trusted Immigration Expertise.",
      desc: "Based in Akasaka, Minato-ku, Tokyo, we specialize in work visas, Business Manager visas, Permanent Residency, and Naturalization.",
    },
    {
      title: "Seamless Visa Processing for<br />Global Talent & Hiring Companies.",
      desc: "As a certified immigration specialist, we handle documentation and Tokyo Immigration Bureau filings so you can focus on what matters.",
    },
    {
      title: "Company Incorporation &<br />Business Manager Visa One-Stop Support.",
      desc: "From Akasaka's business hub, we guide international founders through corporate setup, business plans, and Certificate of Eligibility approval.",
    },
    {
      title: "Communicate Directly in English or Japanese—<br />No Language Barriers.",
      desc: "Our principal scrivener welcomes consultations directly in English, explaining every step of Japanese immigration procedures clearly and calmly.",
    },
    {
      title: "Permanent Residency, Spouse Visas &<br />Related Corporate or Estate Legal Services.",
      desc: "Alongside our core immigration practice, we assist with business licenses, wills, and inheritance. Contact us for a free initial consultation.",
    },
  ],
};

const msgLayers = [
  document.getElementById("msg-layer-0"),
  document.getElementById("msg-layer-1"),
];
let currentMessageIndex = 0;
let activeMsgLayer = 0;
let isMessageTransitioning = false;

function setHeroMessageImmediate(index, lang) {
  const data = heroMessages[lang][index];
  const layer = msgLayers[activeMsgLayer];
  layer.querySelector(".hero__title").innerHTML = data.title;
  layer.querySelector(".hero__desc").textContent = data.desc;
}

function rotateHeroMessage() {
  if (isMessageTransitioning) return;
  isMessageTransitioning = true;

  const nextIndex = (currentMessageIndex + 1) % heroMessages[currentLang].length;
  const nextLayerIdx = 1 - activeMsgLayer;

  const currentLayer = msgLayers[activeMsgLayer];
  const nextLayer = msgLayers[nextLayerIdx];
  const nextData = heroMessages[currentLang][nextIndex];

  nextLayer.querySelector(".hero__title").innerHTML = nextData.title;
  nextLayer.querySelector(".hero__desc").textContent = nextData.desc;
  nextLayer.setAttribute("aria-hidden", "false");
  currentLayer.setAttribute("aria-hidden", "true");

  currentLayer.classList.remove("active");
  currentLayer.classList.add("exiting");
  nextLayer.classList.add("active");

  setTimeout(() => {
    currentLayer.classList.remove("exiting");
    currentMessageIndex = nextIndex;
    activeMsgLayer = nextLayerIdx;
    isMessageTransitioning = false;
  }, 1200);
}

setInterval(rotateHeroMessage, 3800);

/* ==================== 4. 言語切り替え処理 ==================== */
function applyLanguage(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  document.body.classList.add("lang-switching");

  setTimeout(() => {
    const dict = translations[lang];
    if (dict.pageTitle) document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

// フォームのプレースホルダー日英切り替え
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    setHeroMessageImmediate(currentMessageIndex, lang);

    document.querySelectorAll(".lang__opt").forEach((opt) => {
      opt.classList.toggle("active", opt.getAttribute("data-lang") === lang);
    });

    document.body.classList.remove("lang-switching");
  }, 180);
}

document.querySelectorAll(".lang__toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextLang = currentLang === "ja" ? "en" : "ja";
    applyLanguage(nextLang);
  });
});

/* ==================== 5. トップ60枚・ランダム画像＆ランダムエフェクトスライドショー ==================== */
const TOTAL_SLIDES = 60;
const IMAGE_FOLDER = "img"; // 画像フォルダ名（images の場合は "images" に変更）

const heroImages = Array.from({ length: TOTAL_SLIDES }, (_, i) => {
  return `${IMAGE_FOLDER}/hero-bg-${i + 1}.jpg`;
});

const slideEffects = [
  { className: "effect-fade", label: "FADE DISSOLVE" },
  { className: "effect-zoom-in", label: "SLOW ZOOM IN" },
  { className: "effect-zoom-out", label: "GENTLE ZOOM OUT" },
  { className: "effect-slide-left", label: "SLIDE LEFT" },
  { className: "effect-slide-right", label: "SLIDE RIGHT" },
  { className: "effect-slide-up", label: "RISE UP" },
  { className: "effect-blur", label: "SOFT FOCUS" },
];

const slideLayers = [
  document.getElementById("slide-layer-0"),
  document.getElementById("slide-layer-1"),
];
const slideCounterEl = document.getElementById("slide-counter");
const slideEffectNameEl = document.getElementById("slide-effect-name");

let currentSlideIndex = 0;
let activeLayerIndex = 0;
let lastEffectIndex = -1;
let isSlideTransitioning = false;

// 2枚目以降を重複なくランダム順に出すためのプール
let remainingIndices = [];
const invalidIndices = new Set();

function refillRandomPool() {
  remainingIndices = [];
  for (let i = 0; i < TOTAL_SLIDES; i++) {
    if (i !== currentSlideIndex && !invalidIndices.has(i)) {
      remainingIndices.push(i);
    }
  }
  // Fisher-Yates シャッフル
  for (let i = remainingIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [remainingIndices[i], remainingIndices[j]] = [remainingIndices[j], remainingIndices[i]];
  }
}

function popRandomSlideIndex() {
  if (remainingIndices.length === 0) {
    refillRandomPool();
  }
  return remainingIndices.length > 0 ? remainingIndices.pop() : 0;
}

// 読み込み成功時は { index, src } を返し、失敗時は別のランダム番号を自動試行
function loadValidRandomImage(maxAttempts = 15) {
  return new Promise((resolve) => {
    let attempts = 0;

    function tryNext() {
      if (attempts >= maxAttempts) {
        resolve({ index: 0, src: heroImages[0] });
        return;
      }
      attempts++;
      const candidateIndex = popRandomSlideIndex();
      const candidateSrc = heroImages[candidateIndex];
      const img = new Image();

      img.onload = () => {
        resolve({ index: candidateIndex, src: candidateSrc });
      };
      img.onerror = () => {
        invalidIndices.add(candidateIndex);
        tryNext();
      };
      img.src = candidateSrc;
    }

    tryNext();
  });
}

function getRandomEffect() {
  let idx;
  do {
    idx = Math.floor(Math.random() * slideEffects.length);
  } while (idx === lastEffectIndex && slideEffects.length > 1);
  lastEffectIndex = idx;
  return slideEffects[idx];
}

// 1枚目は必ず hero-bg-1.jpg を表示
function initHeroSlideshow() {
  const firstImg = new Image();
  firstImg.onload = () => {
    slideLayers[0].style.backgroundImage = `url('${heroImages[0]}')`;
    slideLayers[0].classList.add("active");
    refillRandomPool();
  };
  firstImg.onerror = () => {
    console.warn("1枚目の画像が見つかりません。フォルダ名(img / images)を確認してください:", heroImages[0]);
  };
  firstImg.src = heroImages[0];
}

// 2枚目以降は画像もエフェクトもランダムに切り替え
async function nextHeroSlide() {
  if (isSlideTransitioning) return;
  isSlideTransitioning = true;

  const { index: nextSlideIndex, src: nextSrc } = await loadValidRandomImage();
  const nextLayerIndex = 1 - activeLayerIndex;

  const currentLayer = slideLayers[activeLayerIndex];
  const nextLayer = slideLayers[nextLayerIndex];
  const chosenEffect = getRandomEffect();

  nextLayer.className = "hero__slide entering";
  nextLayer.style.backgroundImage = `url('${nextSrc}')`;

  void nextLayer.offsetWidth;
  nextLayer.classList.add(chosenEffect.className);

  if (slideCounterEl) {
    slideCounterEl.textContent = `${String(nextSlideIndex + 1).padStart(2, "0")} / ${TOTAL_SLIDES}`;
  }
  if (slideEffectNameEl) {
    slideEffectNameEl.textContent = chosenEffect.label;
  }

  setTimeout(() => {
    currentLayer.className = "hero__slide";
    nextLayer.className = "hero__slide active";
    currentSlideIndex = nextSlideIndex;
    activeLayerIndex = nextLayerIndex;
    isSlideTransitioning = false;
  }, 2600);
}

initHeroSlideshow();
setInterval(nextHeroSlide, 6500);

/* ==================== 6. スクロール時のゆっくり表示（ScrollReveal） ==================== */
const slowScrollOption = {
  distance: "45px",
  origin: "bottom",
  duration: 1800,
  delay: 150,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  viewFactor: 0.15,
  reset: false,
};

ScrollReveal().reveal(".header__badge", {
  ...slowScrollOption,
  delay: 200,
});
ScrollReveal().reveal(".hero__message__stack", {
  ...slowScrollOption,
  delay: 450,
});
ScrollReveal().reveal(".header__actions", {
  ...slowScrollOption,
  delay: 750,
});

ScrollReveal().reveal(".shop__card", {
  ...slowScrollOption,
  interval: 300,
});

ScrollReveal().reveal(".about__image", {
  ...slowScrollOption,
  origin: "left",
});
ScrollReveal().reveal(".about__content .section__header", {
  ...slowScrollOption,
  delay: 200,
});
ScrollReveal().reveal(".about__content .section__description", {
  ...slowScrollOption,
  delay: 400,
  interval: 300,
});
ScrollReveal().reveal(".about__stats", {
  ...slowScrollOption,
  delay: 700,
});

ScrollReveal().reveal(".choose__header", {
  ...slowScrollOption,
});
ScrollReveal().reveal(".swiper", {
  ...slowScrollOption,
  delay: 300,
});

ScrollReveal().reveal(".banner__emblem", {
  ...slowScrollOption,
  scale: 0.92,
});
ScrollReveal().reveal(".banner__container > p", {
  ...slowScrollOption,
  interval: 250,
});

ScrollReveal().reveal(".footer__col", {
  ...slowScrollOption,
  interval: 200,
});

ScrollReveal().reveal(".about__representative", {
  ...slowScrollOption,
  delay: 550,
});

/* ==================== 7. 専門分野スライダー（Swiper） ==================== */
const swiper = new Swiper(".swiper", {
  loop: true,
  slidesPerView: "auto",
  spaceBetween: 24,
  speed: 1000,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
});


/* ==================== 8. お問い合わせフォーム送信（GSS + GAS連携） ==================== */
// ▼ GASでデプロイした「ウェブアプリのURL」をここに貼り付けます
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxgGLc6teG5e9QUfj3pC4K0lDGqjjYQ-30LFhYv6GxKvIY37Mz3GtvCaFxRGnwK91Al/exec";

const inquiryForm = document.getElementById("inquiry-form");
const formSubmitBtn = document.getElementById("form-submit-btn");
const formStatusEl = document.getElementById("form-status");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const btnTextSpan = formSubmitBtn.querySelector("span");
    const originalBtnText = btnTextSpan.textContent;

    formSubmitBtn.disabled = true;
    btnTextSpan.textContent = currentLang === "en" ? "Sending..." : "送信中...";
    formStatusEl.className = "form__status";
    formStatusEl.textContent = "";

    const payload = {
      lang: currentLang,
      name: document.getElementById("form-name").value,
      email: document.getElementById("form-email").value,
      phone: document.getElementById("form-phone").value,
      method: document.getElementById("form-method").value,
      category: document.getElementById("form-category").value,
      message: document.getElementById("form-message").value,
    };

    try {
      // text/plain で送信することでGAS特有のCORSプリフライトエラーを回避
      const response = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.status === "success") {
        formStatusEl.className = "form__status is-success";
        formStatusEl.innerHTML =
          currentLang === "en"
            ? "Thank you! Your inquiry has been sent successfully. A confirmation email has been delivered to your inbox."
            : "お問い合わせを受け付けました。ご入力いただいたメールアドレス宛に自動返信メールをお送りいたしましたのでご確認ください。";
        inquiryForm.reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (error) {
      formStatusEl.className = "form__status is-error";
      formStatusEl.innerHTML =
        currentLang === "en"
          ? "Sorry, an error occurred while sending your message. Please try again later or contact us by phone."
          : "送信中にエラーが発生しました。通信環境をご確認のうえ再度お試しいただくか、お電話にてお問い合わせください。";
    } finally {
      formSubmitBtn.disabled = false;
      btnTextSpan.textContent = originalBtnText;
    }
  });
}

// スクロール表示にもフォームを追加
ScrollReveal().reveal(".contact__header", {
  ...slowScrollOption,
});
ScrollReveal().reveal(".contact__form", {
  ...slowScrollOption,
  delay: 250,
});


// ==================== リアルタイムアクセス解析送信（IP・地域対応版） ====================
(async function sendAccessLog() {
  const ANALYTICS_GAS_URL = "https://script.google.com/macros/s/AKfycbyC3hCr4aXazfHapO5oR55txnZIY7FXBkvBmrPt2FEEiEGpQEOYtBgXwF6qqptDU8gq/exec";
  if (!ANALYTICS_GAS_URL || ANALYTICS_GAS_URL.includes("ここに")) return;

  const savedLang = localStorage.getItem("preferredLang") || "ja";
  let ipAddress = "取得不可";
  let regionInfo = "";

  // IPアドレスと国・地域を取得（タイムアウト対策で最大2秒待機）
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    const res = await fetch("https://ipapi.co/json/", { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const geo = await res.json();
      ipAddress = geo.ip || "取得不可";
      regionInfo = [geo.country_name, geo.region, geo.city].filter(Boolean).join(" / ");
    }
  } catch (_) {
    // 広告ブロッカー等でIP取得がブロックされた場合もアクセスログ自体は送信する
    try {
      const resFallback = await fetch("https://api.ipify.org?format=json");
      if (resFallback.ok) {
        const data = await resFallback.json();
        ipAddress = data.ip || "取得不可";
      }
    } catch (__) {}
  }

  const payload = {
    url: window.location.href,
    referrer: document.referrer || "直接アクセス",
    lang: savedLang,
    screenWidth: window.innerWidth,
    userAgent: navigator.userAgent,
    ip: ipAddress,
    region: regionInfo
  };

  fetch(ANALYTICS_GAS_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(payload)
  }).catch(() => {});
})();





















