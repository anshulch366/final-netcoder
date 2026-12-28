import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Best Digital Marketing Course in Dharamshala, Kangra, H.P. | Netcoder Technology", description: "" };

const courseHeading = "Best Digital Marketing Course in Dharamshala, Kangra, H.P. | Netcoder Technology";
const courseDescription = "Digital marketing has become one of the fastest-growing career fields in today’s online business and branding industry. Netcoder Technology’s Digital Marketing course in Dharamshala is designed to help students, freelancers, entrepreneurs, and professionals build practical skills in online marketing, advertising, and digital brand growth. The training program covers SEO, Google Ads, Meta Ads, social media marketing, content marketing, branding, YouTube marketing, analytics, and performance marketing through practical assignments, live projects, and real-world campaign strategies. Students gain hands-on experience working with modern digital marketing tools and audience engagement techniques used across industries. With project-based learning, expert mentorship, and practical campaign experience, this program helps learners develop industry-ready skills for careers in digital marketing, social media management, online branding, and performance advertising across Dharamshala, Himachal Pradesh, and beyond.";
const courseImage = "/site-assets/images/digital-marketing.webp";
const courseImageAlt = "Digital Marketing training at Netcoder Technology";
const courseTopics = [
  {
    "title": "Introduction to Digital Marketing",
    "detail": "Digital Marketing is the game-changer in today's business landscape! throughout the entire experience."
  },
  {
    "title": "Scope of Digital Marketing",
    "detail": "The Indian Digital Marketing market attained a value of million in 2023.The market is expected to grow at a from 2024 to 2032 to reach a value of million. ."
  },
  {
    "title": "Fundamentals of Digital Marketing.",
    "detail": "The fundamentals of digital marketing encompass essential strategies for promoting products or services online. This includes optimizing websites for search engines (SEO), crafting engaging content, leveraging social media platforms, employing email marketing, and utilizing online advertising."
  },
  {
    "title": "Domain Marketing, Website Planning & Creation",
    "detail": "Optimize your online presence with expert domain marketing and strategic website planning, ensuring a seamless creation process that drives engagement and growth."
  },
  {
    "title": "Introduction to SEO",
    "detail": "Unlock the potential of your website with SEO, the practice of optimizing your content to improve search engine rankings, attract organic traffic, and boost visibility in search results."
  },
  {
    "title": "Web Analytics + GA4",
    "detail": "Gain valuable insights into your website's performance with Web Analytics and GA4, helping you make data-driven decisions to enhance user experience and achieve your business goals."
  },
  {
    "title": "Performance Marketing (Meta Ads)",
    "detail": "Maximize your ROI with Performance Marketing through Meta Ads, delivering targeted campaigns that drive conversions and accelerate growth. Leverage advanced analytics to optimize every ad for peak performance and measurable results."
  },
  {
    "title": "Performance Marketing (Google Ads)",
    "detail": "IMaximize your ROI with Performance Marketing through Google Ads, targeting the right audience with precision to drive conversions and elevate your brand's online presence."
  },
  {
    "title": "Social Media Marketing",
    "detail": "Amplify your brand's reach and engagement with strategic Social Media Marketing, seamlessly integrating your website content to connect with a broader audience and drive conversions."
  },
  {
    "title": "Content Marketing & Blogging",
    "detail": "Elevate your brand with content marketing and blogging, crafting compelling stories that engage your audience, boost your online presence, and drive sustainable growth."
  },
  {
    "title": "Performance Marketing (Other Platforms)",
    "detail": "\"Leverage the power of performance marketing on platforms like Instagram, Twitter, and more to drive targeted traffic, amplify your brand presence, and achieve measurable results."
  },
  {
    "title": "Influencer Marketing",
    "detail": "\"\"Leverage the power of Influencer Marketing and beyond to amplify your brand's reach, engage your target audience, and drive authentic connections that convert."
  },
  {
    "title": "Email Marketing & Whatsapp Marketing",
    "detail": "Explore effective strategies like Email Marketing, Whatsapp Marketing, and more to elevate your website's engagement, conversion rates, and overall online presence."
  },
  {
    "title": "Online Reputation Management (ORM) + Conversion Rate Optimization (CRO)",
    "detail": "Enhance your digital footprint with comprehensive Online Reputation Management (ORM) and Conversion Rate Optimization (CRO), empowering your website to attract, engage, and convert visitors effectively."
  }
];
const courseFaqs = [
  {
    "question": "Is This Digital Marketing Course Suitable For Beginners In Dharamshala?",
    "answer": "Yes, this program is designed for students, freelancers, entrepreneurs, and beginners in Dharamshala and Himachal Pradesh who want to build practical digital marketing skills."
  },
  {
    "question": "Will I Learn SEO & Google Ads Practically?",
    "answer": "Yes, students gain hands-on experience in SEO, Google Ads, Meta Ads, social media marketing, audience targeting, and live digital campaign management."
  },
  {
    "question": "Are Practical Marketing Projects Included In Training?",
    "answer": "Yes, the course includes live projects, branding assignments, ad campaign practice, and real-world marketing strategies for practical industry exposure."
  },
  {
    "question": "Is This Course Helpful For Freelancing & Business Promotion?",
    "answer": "Absolutely. The training is highly useful for freelancers, startups, local businesses, influencers, and entrepreneurs looking to grow online visibility and branding."
  },
  {
    "question": "Does Netcoder Provide Certification & Career Guidance?",
    "answer": "Yes, Netcoder Technology provides certification, portfolio guidance, project mentorship, and career support to help learners explore opportunities in digital marketing and online branding."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="digital-marketing" />;
}
