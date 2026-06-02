import React, { useEffect } from 'react';

const SEO = ({ title, description, keywords, image, url, type = 'website', schemaData }) => {
  useEffect(() => {
    // Update Document Title
    const baseTitle = "ShoppingUz | Eng Sifatli Mahsulotlar Onlayn Do'koni";
    document.title = title ? `${title} | ShoppingUz` : baseTitle;

    // Update Meta Description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || "ShoppingUz - O'zbekistondagi eng zamonaviy onlayn do'kon. Sifatli kiyimlar, texnika va aksessuarlar.");
    }

    // Update Meta Keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords || "shoppinguz, shop, onlayn do'kon, kiyimlar, texnika, o'zbekiston shopping, shopping uz, onlayn xarid");
    }

    // Update OG Tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title || baseTitle);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description || "ShoppingUz - O'zbekistondagi eng zamonaviy onlayn do'kon.");

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && image) ogImage.setAttribute('content', image);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && url) ogUrl.setAttribute('content', url);

    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) ogType.setAttribute('content', type);

    // Update Twitter Tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title || baseTitle);

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', description || "ShoppingUz - O'zbekistondagi eng zamonaviy onlayn do'kon.");

    // Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (url) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', url);
    }

    // Structured Data (JSON-LD)
    let script = document.getElementById('json-ld');
    if (schemaData) {
      if (!script) {
        script = document.createElement('script');
        script.id = 'json-ld';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.text = JSON.stringify(schemaData);
    } else {
      if (script) script.remove();
    }
  }, [title, description, keywords, image, url, type, schemaData]);

  return null;
};

export default SEO;
