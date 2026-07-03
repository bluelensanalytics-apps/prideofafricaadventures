import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { VALID_LANGS, getLangFromPath, buildLangUrl } from '@/lib/LanguageContext';

const HREFLANG_MAP = { en: 'en', fr: 'fr', de: 'de', es: 'es', it: 'it', pt: 'pt', ru: 'ru', zh: 'zh-CN', ja: 'ja', ko: 'ko', ar: 'ar', hi: 'hi' };

const META = {
  en: { title: 'Pride of Africa Adventures & Safaris | Kenya, Tanzania & Uganda Safaris', description: 'Authentic African safaris in Kenya, Tanzania, Uganda, Ethiopia, Zanzibar & Seychelles. Custom itineraries by local safari experts.' },
  fr: { title: 'Pride of Africa Aventures & Safaris | Safaris Kenya, Tanzanie & Ouganda', description: 'Safaris authentiques au Kenya, Tanzanie, Ouganda, Éthiopie, Zanzibar & Seychelles. Itinéraires sur mesure par des experts locaux.' },
  de: { title: 'Pride of Africa Adventures & Safaris | Kenia, Tansania & Uganda Safaris', description: 'Authentische Afrika-Safaris in Kenia, Tansania, Uganda, Äthiopien, Sansibar & Seychellen. Maßgeschneiderte Routen von lokalen Experten.' },
  es: { title: 'Pride of Africa Adventures & Safaris | Safaris en Kenia, Tanzania y Uganda', description: 'Safaris auténticos en Kenia, Tanzania, Uganda, Etiopía, Zanzíbar y Seychelles. Itinerarios personalizados por expertos locales.' },
  it: { title: 'Pride of Africa Adventures & Safaris | Safari in Kenya, Tanzania e Uganda', description: 'Safari autentici in Kenya, Tanzania, Uganda, Etiopia, Zanzibar e Seychelles. Itinerari personalizzati da esperti locali.' },
  pt: { title: 'Pride of Africa Adventures & Safaris | Safaris no Quênia, Tanzânia e Uganda', description: 'Safaris autênticos no Quênia, Tanzânia, Uganda, Etiópia, Zanzibar e Seychelles. Itinerários personalizados por especialistas locais.' },
  ru: { title: 'Pride of Africa Adventures & Safaris | Сафари в Кении, Танзании и Уганде', description: 'Аутентичные африканские сафари в Кении, Танзании, Уганде, Эфиопии, Занзибаре и Сейшелах. Индивидуальные маршруты от местных экспертов.' },
  zh: { title: 'Pride of Africa Adventures & Safaris | 肯尼亚、坦桑尼亚和乌干达Safari', description: '在肯尼亚、坦桑尼亚、乌干达、埃塞俄比亚、桑给巴尔和塞舌尔的正宗非洲Safari。由当地Safari专家定制的行程。' },
  ja: { title: 'Pride of Africa Adventures & Safaris | ケニア、タンザニア、ウガンダサファリ', description: 'ケニア、タンザニア、ウガンダ、エチオピア、ザンジバル、セーシェルでの本格的なアフリカンサファリ。現地のサファリ専門家によるカスタマイズ旅程。' },
  ko: { title: 'Pride of Africa Adventures & Safaris | 케냐, 탄자니아, 우간다 사파리', description: '케냐, 탄자니아, 우간다, 에티오피아, 잔지바르, 세이셸에서의 진정한 아프리카 사파리. 현지 사파리 전문가가 맞춤 일정을 제공합니다.' },
  ar: { title: 'Pride of Africa Adventures & Safaris | سفاري في كينيا وتنزانيا وأوغندا', description: 'سفاري أفريقية أصيلة في كينيا وتنزانيا وأوغندا وإثيوبيا وزنجبار وسيشل. مسارات مخصصة بواسطة خبراء محليين.' },
  hi: { title: 'Pride of Africa Adventures & Safaris | केन्या, तंजानिया और युगांडा सफारी', description: 'केन्या, तंजानिया, युगांडा, इथियोपिया, ज़ांज़ीबार और सेशेल्स में प्रामाणिक अफ्रीकी सफारी। स्थानीय सफारी विशेषज्ञों द्वारा अनुकूलित यात्रा।' },
};

function upsertLink(rel, hreflang, href) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertMetaProperty(property, content) {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.content = content;
}

export default function SeoManager() {
  const location = useLocation();
  const currentLang = getLangFromPath(location.pathname);

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = origin + buildLangUrl(currentLang, location.pathname);

    // Canonical
    upsertLink('canonical', null, canonicalUrl);

    // hreflang for each language + x-default
    VALID_LANGS.forEach(lang => {
      const hreflang = HREFLANG_MAP[lang] || lang;
      const url = origin + buildLangUrl(lang, location.pathname);
      upsertLink('alternate', hreflang, url);
    });
    upsertLink('alternate', 'x-default', origin + buildLangUrl('en', location.pathname));

    // Meta tags
    const meta = META[currentLang] || META.en;
    document.title = meta.title;
    upsertMeta('description', meta.description);
    upsertMetaProperty('og:title', meta.title);
    upsertMetaProperty('og:description', meta.description);
    upsertMetaProperty('og:locale', HREFLANG_MAP[currentLang] || 'en');
    upsertMetaProperty('og:url', canonicalUrl);
  }, [location.pathname, currentLang]);

  return null;
}