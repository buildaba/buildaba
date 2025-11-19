import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { getSEOData, organizationData, socialProfiles } from "../data/seoConfig";
import { getSchemaMarkup } from "../data/schemaConfig";

/**
 * SEO Component - Provides comprehensive meta tags, Open Graph, Twitter Cards, and Schema.org markup
 * 
 * Usage:
 * <SEO /> - Auto-detects route and applies appropriate SEO
 * <SEO title="Custom Title" description="Custom desc" /> - Override defaults
 */
export default function SEO({ 
  title,
  description, 
  image, 
  type,
  keywords,
  noindex,
  canonical,
  schema
}) {
  const location = useLocation();
  const pathname = location.pathname;
  
  // Get SEO data for current route
  const routeData = getSEOData(pathname);
  
  // Use props if provided, otherwise use route defaults
  const finalTitle = title || routeData.title;
  const finalDescription = description || routeData.description;
  const finalImage = image || routeData.image || `https://buildaba.com/og-default.png`;
  const finalType = type || routeData.type || "website";
  const finalKeywords = keywords || routeData.keywords || "";
  const shouldNoindex = noindex !== undefined ? noindex : routeData.noindex || false;
  const finalCanonical = canonical || `https://buildaba.com${pathname}`;
  
  // Get Schema.org markup for this page
  const schemaMarkup = schema || getSchemaMarkup(pathname, {
    title: finalTitle,
    description: finalDescription,
    image: finalImage
  });

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{finalTitle}</title>
      <meta name="title" content={finalTitle} />
      <meta name="description" content={finalDescription} />
      {finalKeywords && <meta name="keywords" content={finalKeywords} />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={finalCanonical} />
      
      {/* Robots */}
      {shouldNoindex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={finalType} />
      <meta property="og:url" content={finalCanonical} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Build ABA" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={finalCanonical} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />
      <meta name="twitter:site" content="@buildaba" />
      <meta name="twitter:creator" content="@buildaba" />
      
      {/* Additional Meta Tags */}
      <meta name="author" content="Build ABA" />
      <meta name="publisher" content="Build ABA" />
      
      {/* Schema.org JSON-LD */}
      {schemaMarkup && (
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      )}
    </Helmet>
  );
}
