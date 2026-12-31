export interface CompanyLogo {
  name: string;
  src: string;
}

const siteLogo = (file: string) => `/site-assets/images/${file}`;

export const PLACEMENT_LOGOS: CompanyLogo[] = [
  { name: "App Mechanic", src: siteLogo("app_mechanic_logo.webp") },
  { name: "Social GTM", src: siteLogo("social_gtm.webp") },
  { name: "Cubix Technologies", src: siteLogo("cubix_technology_logo.webp") },
  { name: "Development Logics", src: siteLogo("Development_logics_logo.webp") },
  { name: "Richest Soft", src: siteLogo("richest_soft_logo.webp") },
  { name: "Social Simba", src: siteLogo("social_Simba.webp") },
  { name: "Swiftedge Solutions", src: siteLogo("swiftedge_solutions_logo.webp") },
  { name: "Cube Infotech", src: siteLogo("cubeinfotech_logo.webp") },
  { name: "Unmetered Technologies", src: siteLogo("unmeteredtechnologies_logo.webp") },
  { name: "Vagabond", src: siteLogo("vagabond_logo.webp") },
  { name: "Signore", src: siteLogo("signore_black.webp") },
];

export const INDUSTRY_LOGOS: CompanyLogo[] = [
  { name: "Amazon", src: siteLogo("amazon-logo-amazon-icon.webp") },
  { name: "Samsung", src: siteLogo("samsung_logo.webp") },
  { name: "Google", src: siteLogo("google_PNG1.webp") },
  { name: "Apple", src: siteLogo("apple-logo-logo-icons-31.webp") },
  { name: "Flipkart", src: siteLogo("Flipkart-logo.webp") },
  { name: "Swiggy", src: siteLogo("swiggy.webp") },
  { name: "Zomato", src: siteLogo("Zomato-logo.webp") },
];
