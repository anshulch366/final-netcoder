import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "WordPress Course in Dharamshala | WordPress Training", description: "" };

const courseHeading = "WordPress Course in Dharamshala | WordPress Training";
const courseDescription = "WordPress powers millions of modern websites and is one of the most popular platforms for website development and blogging. Netcoder Technology’s WordPress Course in Dharamshala is designed for students, freelancers, entrepreneurs, and beginners who want practical website creation skills without advanced coding. The training covers WordPress Installation, Elementor, Theme Customization, Plugin Management, Responsive Website Design, Blog Creation, SEO Basics, and Business Website Development through practical assignments and live projects. Students gain hands-on experience building professional websites using real-world WordPress workflows. Netcoder Technology’s WordPress Training in Himachal Pradesh helps learners build practical website development skills for opportunities in freelancing, blogging, website management, digital marketing support, and online business services.";
const courseImage = "/site-assets/images/wordpress.webp";
const courseImageAlt = "Wordpress";
const courseTopics = [
  {
    "title": "Introduction to WordPress",
    "detail": "The fundamentals of WordPress are covered in weeks one and two, along with an outline of its ecosystem and the distinctions between WordPress.com and WordPress.org. Students gain knowledge of installing and configuring WordPress websites, utilizing the WordPress Dashboard, and handling posts, pages, media, and site settings."
  },
  {
    "title": "Content Creation and Management",
    "detail": "Creating and managing content is the main focus of weeks three and four. This includes organizing and writing pages and posts, applying tags and categories, and handling media files. Additionally, advanced content techniques are covered in class, including working with custom fields and metadata, building custom post types and taxonomies, and using both the Classic Editor and the Block Editor (Gutenberg)."
  },
  {
    "title": "Themes and Design",
    "detail": "WordPress themes are introduced in weeks five and six, along with information on how to install them and customize them using the Customizer and theme options. After that, students dive into more complex theme customization, which includes using page builders like Elementor and WPBakery, creating and editing child themes, and modifying templates and layouts."
  },
  {
    "title": "Plugins and Functionality",
    "detail": "The seventh and eighth weeks are devoted to the installation, configuration, and addition of features for backups, security, and search engine optimization of essential plugins. Additionally, students study advanced plugin usage, including the fundamentals of custom plugin development, integrating third-party services and APIs, and performance-enhancing plugin optimization."
  },
  {
    "title": "Site Management and Optimization",
    "detail": "Essential site management and security procedures, such as routine updates, backups, and user permissions, are covered in weeks nine and ten. Following their education in best practices for WordPress site security, students concentrate on performance optimization, increasing site speed through the use of CDNs, caching solutions, and database and image optimization."
  },
  {
    "title": "E-Commerce and Advanced Features",
    "detail": "WooCommerce is introduced in weeks eleven and twelve, along with topics on product, order, and customer setup, configuration, and management. Next, students investigate more complex e-commerce functionalities, such as incorporating shipping choices, payment gateway integration, and membership and subscription extension use."
  },
  {
    "title": "SEO and Analytics",
    "detail": "WordPress SEO fundamentals are covered in weeks thirteen and fourteen. These topics include on-page optimization, utilizing SEO plugins like Yoast SEO, and comprehending best practices. The next step is for students to learn how to integrate Google Analytics, monitor user behavior and site performance, and analyze data to produce informative reports."
  },
  {
    "title": "Project and Portfolio Development",
    "detail": "The fifteenth and sixteenth weeks are devoted to developing a comprehensive WordPress project, which includes organizing, putting features into place, testing, and debugging. After that, they develop a website for their professional portfolio, defend and present their work, and get ready for internships and other real-world applications."
  }
];
const courseFaqs = [
  {
    "question": "Is WordPress Good For Beginners In Website Development?",
    "answer": "Yes. WordPress is beginner-friendly and allows learners to create professional websites, blogs, and business websites without advanced coding knowledge."
  },
  {
    "question": "Will I Learn Elementor & Theme Customization?",
    "answer": "Absolutely. Students learn Elementor page building, theme customization, responsive layouts, plugin management, and modern website design workflows."
  },
  {
    "question": "Can I Build Business Websites After Completing This Course?",
    "answer": "Yes. The training helps students create portfolio websites, company websites, blogs, landing pages, and dynamic business websites using WordPress."
  },
  {
    "question": "Is WordPress Useful For Freelancing & Online Work?",
    "answer": "Yes. WordPress development is highly popular in freelancing, website management, blogging, and small business website creation services."
  },
  {
    "question": "What Career Opportunities Are Available After WordPress Training?",
    "answer": "After completing the course, learners can explore opportunities in WordPress Development, Website Management, Freelancing, Blogging, Digital Marketing Support, and Website Design Services."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="wordpress" />;
}
