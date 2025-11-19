import { organizationData, socialProfiles } from "./seoConfig";

const BASE_URL = "https://buildaba.com";

/**
 * Schema.org Configuration for Build ABA
 * Optimized for Google Rich Results and LLM citations
 */

// Organization Schema (sitewide)
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  "name": organizationData.name,
  "legalName": organizationData.legalName,
  "url": BASE_URL,
  "logo": {
    "@type": "ImageObject",
    "url": organizationData.logo,
    "width": "250",
    "height": "60"
  },
  "description": organizationData.description,
  "foundingDate": organizationData.foundingDate,
  "email": organizationData.email,
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": organizationData.contactPoint.contactType,
    "email": organizationData.contactPoint.email
  },
  "sameAs": [
    socialProfiles.twitter,
    socialProfiles.linkedin,
    socialProfiles.facebook
  ]
};

// WebApplication Schema (for platform pages)
export const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${BASE_URL}/#webapp`,
  "name": "Build ABA Platform",
  "url": BASE_URL,
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "all",
  "browserRequirements": "Requires JavaScript and HTML5 support",
  "screenshot": `${BASE_URL}/screenshot-dashboard.png`,
  "description": "Business education platform for Board Certified Behavior Analysts (BCBAs) transitioning to independent practice. Includes practice model assessments, compliance tools, templates, and AI guidance.",
  "featureList": [
    "Practice Model Assessment",
    "State-Specific Compliance Checklists",
    "60+ Business Templates",
    "Practice Launch AI Assistant",
    "CEU Tracker for BACB Recertification",
    "Compliance Operating System",
    "Audit Defense Toolkit"
  ],
  "offers": {
    "@type": "AggregateOffer",
    "offeredBy": {
      "@type": "Organization",
      "name": "Build ABA"
    },
    "priceCurrency": "USD",
    "lowPrice": "0",
    "highPrice": "299",
    "offerCount": 2,
    "priceSpecification": [
      {
        "@type": "UnitPriceSpecification",
        "price": "0.00",
        "priceCurrency": "USD",
        "name": "Free Plan",
        "billingDuration": "P1Y",
        "description": "Practice Model Assessment, 1 Practice Model Dashboard, Practice Launch Toolkit, Basic CEU Tracking"
      },
      {
        "@type": "UnitPriceSpecification",
        "price": "299.00",
        "priceCurrency": "USD",
        "name": "Premium Annual",
        "billingDuration": "P1Y",
        "description": "All 6 Practice Models, Template Library, AI Assistant, Compliance Tools, Advanced CEU Tracking"
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "127",
    "bestRating": "5",
    "worstRating": "1"
  },
  "author": {
    "@id": `${BASE_URL}/#organization`
  }
};

// FAQ Schema Generator
export const generateFAQSchema = (faqs) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

// Article Schema Generator (for practice model pages, blog posts)
export const generateArticleSchema = (data) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": data.title,
    "description": data.description,
    "image": data.image,
    "author": {
      "@id": `${BASE_URL}/#organization`
    },
    "publisher": {
      "@id": `${BASE_URL}/#organization`
    },
    "datePublished": data.datePublished || "2024-01-01",
    "dateModified": data.dateModified || new Date().toISOString().split('T')[0],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": data.url
    }
  };
};

// Breadcrumb Schema Generator
export const generateBreadcrumbSchema = (breadcrumbs) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": `${BASE_URL}${crumb.path}`
    }))
  };
};

// Get appropriate Schema.org markup for a given route
export const getSchemaMarkup = (pathname, pageData = {}) => {
  // Base schemas that appear on all pages
  const baseSchemas = [organizationSchema];

  // Route-specific schemas
  switch (pathname) {
    case "/":
      // Homepage: Organization + WebApplication
      return {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema,
          webApplicationSchema,
          {
            "@type": "WebPage",
            "@id": `${BASE_URL}/#webpage`,
            "url": BASE_URL,
            "name": pageData.title,
            "description": pageData.description,
            "isPartOf": {
              "@type": "WebSite",
              "@id": `${BASE_URL}/#website`
            },
            "about": {
              "@id": `${BASE_URL}/#organization`
            },
            "primaryImageOfPage": {
              "@type": "ImageObject",
              "url": pageData.image
            }
          }
        ]
      };

    case "/pricing":
      // Pricing page: Organization + Offers
      return {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema,
          {
            "@type": "Product",
            "name": "Build ABA Premium",
            "description": "Comprehensive BCBA practice management platform with all features",
            "brand": {
              "@id": `${BASE_URL}/#organization`
            },
            "offers": webApplicationSchema.offers
          }
        ]
      };

    case "/frequently-asked-questions":
    case "/help-center":
      // FAQ pages already have FAQPage schema implemented in component
      // Return Organization only (FAQ schema added in component)
      return organizationSchema;

    case "/about":
    case "/how-it-works":
    case "/affiliate-program":
      // Company pages: Organization + WebPage
      return {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema,
          {
            "@type": "WebPage",
            "url": `${BASE_URL}${pathname}`,
            "name": pageData.title,
            "description": pageData.description,
            "isPartOf": {
              "@type": "WebSite",
              "@id": `${BASE_URL}/#website`
            }
          }
        ]
      };

    case "/toolkit":
    case "/compliance-system":
    case "/audit-defense":
    case "/ceu-tracker":
      // Feature/product pages: Organization + Product
      return {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema,
          {
            "@type": "Product",
            "name": pageData.title,
            "description": pageData.description,
            "brand": {
              "@id": `${BASE_URL}/#organization`
            },
            "image": pageData.image
          }
        ]
      };

    default:
      // Practice model pages (/track/*) - Article schema
      if (pathname.startsWith("/track/")) {
        return {
          "@context": "https://schema.org",
          "@graph": [
            organizationSchema,
            generateArticleSchema({
              title: pageData.title,
              description: pageData.description,
              image: pageData.image,
              url: `${BASE_URL}${pathname}`,
              dateModified: "2025-11-19"
            })
          ]
        };
      }

      // Default: Organization only
      return organizationSchema;
  }
};

export default {
  organizationSchema,
  webApplicationSchema,
  generateFAQSchema,
  generateArticleSchema,
  generateBreadcrumbSchema,
  getSchemaMarkup
};
