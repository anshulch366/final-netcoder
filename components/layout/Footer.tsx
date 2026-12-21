import { Footer13, type Footer13Column, type Footer13SocialLink } from "@/components/ui/footer-13";

const columns: Footer13Column[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Courses", href: "/courses" },
      { label: "Resource Library", href: "/resources" },
      { label: "Services", href: "/services" },
      { label: "Gallery", href: "/gallery" },
      { label: "Career", href: "/career" },
    ],
  },
  {
    title: "Top Courses",
    links: [
      { label: "Full Stack Development", href: "/fullstack-web-development" },
      { label: "Graphics & Web Designing", href: "/graphic-and-web-designing" },
      { label: "MERN Stack", href: "/mern-stack" },
      { label: "MEAN Stack", href: "/mean-stack" },
      { label: "Python Course", href: "/software-engineering" },
    ],
  },
  {
    title: "Features",
    links: [
      { label: "Graphic Designing", href: "/foundation-graphic" },
      { label: "Animation", href: "/animation" },
      { label: "UI & UX Design", href: "/ui-ux" },
      { label: "Digital Marketing", href: "/digital-marketing" },
      { label: "Content Creation", href: "/digital-content-creator" },
    ],
  },
  {
    title: "Professional Training",
    links: [
      { label: "Data Science & ML", href: "/data-science-machine-learning" },
      { label: "Business Analytics", href: "/business-analytics" },
      { label: "System Design", href: "/system-design" },
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "Ethical Hacking", href: "/ethical-hacking" },
    ],
  },
];

const socialLinks: Footer13SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1A4aHPyWvY/?mibextid=wwXIfr",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/netcodertechnology?knvt=ZHBiYWxrdXN2ampw",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true" style={{ fill: "none" }}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.7" cy="6.6" r=".8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@netcodertechnology?si=97WqnXpOxecOeqL7",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
      </svg>
    ),
  },
];

const bottomLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
];

export default function Footer() {
  return (
    <Footer13
      heroSrc="/site-assets/images/dharamshala-hills-footer.webp"
      heroAlt="Illustrated sunset panorama of the Dharamshala hills and Dhauladhar mountain range"
      brandName="Netcoder Technology"
      brandLocation="Dharamshala, Himachal Pradesh · Classroom & Online"
      columns={columns}
      emailPlaceholder="Enter your email"
      subscribeLabel="Subscribe"
      subscribeTagline={"Get updates on new batches, free workshops,\nand career resources from Netcoder."}
      socialLinks={socialLinks}
      bottomLinks={bottomLinks}
    />
  );
}
