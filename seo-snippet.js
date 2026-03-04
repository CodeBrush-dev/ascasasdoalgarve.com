// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.ascasasdoalgarve.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.ascasasdoalgarve.com/","title_tag":"Algarve vacances maisons rurales | As Casas do Algarve","meta_description":"Algarve vacances en maisons rurales près de Faro, jardin privé, piscine partagée Algarve et tourisme rural Algarve pour un confort famille Algarve au calme."},{"page_url":"https://www.ascasasdoalgarve.com/blank-1","title_tag":"Maisons rurales Algarve confort famille | As Casas do Algarve","meta_description":"Complexe de 4 maisons rurales Algarve à Faro, idéal pour le confort famille Algarve, hébergement paisible Faro et activités plein air Algarve en toute tranquillité."},{"page_url":"https://www.ascasasdoalgarve.com/blank-4","title_tag":"Piscine partagée Algarve jardin privé | As Casas do Algarve","meta_description":"Location maison Algarve avec piscine partagée Algarve, jardin privé Faro, équipements complets, proche villas Estoi et nombreuses activités plein air Algarve."},{"page_url":"https://www.ascasasdoalgarve.com/blank-5","title_tag":"Location maison Algarve tarifs famille | As Casas do Algarve","meta_description":"Découvrez nos tarifs location maison Algarve pour 6 personnes, parfait pour le confort famille Algarve, proche Faro, plage et patrimoine touristique local."},{"page_url":"https://www.ascasasdoalgarve.com/blank-2","title_tag":"Hébergement paisible Faro contact | As Casas do Algarve","meta_description":"Contactez As Casas do Algarve pour votre hébergement paisible Faro, location maison Algarve avec jardin privé et piscine partagée Algarve en tourisme rural."}],"keywords":["Algarve vacances","maisons rurales Algarve","hébergement paisible Faro","villas Estoi","piscine partagée Algarve","location maison Algarve","jardin privé Faro","tourisme rural Algarve","confort famille Algarve","activités plein air Algarve"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": "https://www.ascasasdoalgarve.com/#lodgingbusiness",
  "name": "As Casas do Algarve",
  "url": "https://www.ascasasdoalgarve.com/",
  "description": "As Casas do Algarve est un complexe de 4 maisons confortables de tourisme rural à Faro, Portugal, avec jardin de 3000 m², piscine partagée, terrain de pétanque, terrain de volley-ball, transats, hamacs, wifi gratuit et petit-déjeuner sur commande.",
  "image": [
    "https://static.wixstatic.com/media/e0d6a0_1660b207ed5549819c14e582857354e2~mv2.jpg/v1/fill/w_123,h_92,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/e0d6a0_1660b207ed5549819c14e582857354e2~mv2.jpg",
    "https://static.wixstatic.com/media/e0d6a0_aa9c98cb5f394b9f8a9a04b0522d24b4~mv2.png/v1/fill/w_123,h_68,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/e0d6a0_aa9c98cb5f394b9f8a9a04b0522d24b4~mv2.png",
    "https://static.wixstatic.com/media/11062b_4af8f458e4804a54b3e681fba5bc400f~mv2.jpeg/v1/fill/w_122,h_82,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_4af8f458e4804a54b3e681fba5bc400f~mv2.jpeg"
  ],
  "logo": "https://static.wixstatic.com/media/e0d6a0_77a7df5580e644e3b9f928d9397e69fe%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/e0d6a0_77a7df5580e644e3b9f928d9397e69fe%7Emv2.jpg",
  "email": "mailto:ascasasdoalgarve@gmail.com",
  "telephone": "+351961016372",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Faro",
    "addressCountry": "PT"
  },
  "amenityFeature": [
    {
      "@type": "LocationFeatureSpecification",
      "name": "Piscine",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Jardin 3000 m²",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Terrain de pétanque",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Terrain de volley-ball",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Wifi gratuit",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Parking privé",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Petit-déjeuner sur commande",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Climatisation",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Lave-linge",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Cuisine équipée",
      "value": true
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Location maison haute saison 1 à 3 personnes",
      "description": "Location d'une maison pour 1 à 3 personnes en haute saison (01 Juin au 30 Septembre), séjour minimum 7 nuits.",
      "price": "1300",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "1300",
        "priceCurrency": "EUR",
        "unitText": "week"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Location maison haute saison 4 à 6 personnes",
      "description": "Location d'une maison pour 4 à 6 personnes en haute saison (01 Juin au 30 Septembre), séjour minimum 7 nuits.",
      "price": "1500",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "1500",
        "priceCurrency": "EUR",
        "unitText": "week"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Location maison basse saison 1 à 3 personnes",
      "description": "Location d'une maison pour 1 à 3 personnes en basse saison (16 Février au 31 Mai et 01 Octobre au 22 Décembre), séjour minimum 3 nuits.",
      "price": "1000",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "1000",
        "priceCurrency": "EUR",
        "unitText": "week"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Location maison basse saison 4 à 6 personnes",
      "description": "Location d'une maison pour 4 à 6 personnes en basse saison (16 Février au 31 Mai et 01 Octobre au 22 Décembre), séjour minimum 3 nuits.",
      "price": "1200",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "1200",
        "priceCurrency": "EUR",
        "unitText": "week"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Réveillon Noël",
      "description": "Location maison pour le réveillon de Noël.",
      "price": "300",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "300",
        "priceCurrency": "EUR",
        "unitText": "night"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Réveillon Fin d'année",
      "description": "Location maison pour le réveillon de la Saint-Sylvestre.",
      "price": "350",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "350",
        "priceCurrency": "EUR",
        "unitText": "night"
      },
      "availability": "https://schema.org/InStock"
    }
  ],
  "containsPlace": {
    "@type": "Accommodation",
    "name": "Complexe de 4 maisons As Casas do Algarve",
    "description": "Complexe de 4 maisons confortables pour un séjour en famille au calme, jusqu'à 6 personnes par maison (enfants inclus). Chaque maison comprend chambres, salle de bain, séjour avec cuisine équipée, terrasse avec salon de jardin et barbecue."
  },
  "founder": {
    "@type": "Person",
    "name": "As Casas do Algarve"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
