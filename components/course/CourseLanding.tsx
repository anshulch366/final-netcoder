import ToolIcon from "./ToolIcon";
import FaqItem from "./FaqItem";
import CourseCompanies from "./CourseCompanies";
import LearnerStories from "@/components/home/sections/LearnerStories";
import PlacedStudentsSection from "@/components/home/sections/PlacedStudentsSection";
import FoundationBlogCards from "./FoundationBlogCards";
import GraphicRoadmap from "./GraphicRoadmap";
import CourseSubwayRoadmap from "./CourseSubwayRoadmap";
import Link from "next/link";
import styles from "@/app/foundation-graphic/page.module.css";

type Topic = { title: string; detail: string };
type Faq = { question: string; answer: string };
type Props = { title: string; description: string; image: string; imageAlt: string; topics: Topic[]; faqs: Faq[]; slug: string };
const tools = [
  ["Photoshop", "adobephotoshop", "Edit images, create compositions and prepare visual assets."], ["Illustrator", "adobeillustrator", "Create vector illustrations, logos and scalable artwork."], ["Canva", "canva", "Create presentations, social content and visual layouts."],
  ["HTML", "html5", "Structure web pages with meaningful content and elements."], ["CSS", "css", "Style layouts and adapt interfaces to different screens."], ["JavaScript", "javascript", "Add interactivity and logic to web applications."], ["TypeScript", "typescript", "Add types to JavaScript for more maintainable applications."], ["React", "react", "Build interactive interfaces using reusable components."], ["Angular", "angular", "Build structured, component-based web applications."], ["Node.js", "nodedotjs", "Run JavaScript on the server and build backend services."], ["Express", "express", "Build web servers and APIs on Node.js."], ["MongoDB", "mongodb", "Store and query application data in a document database."], ["MySQL", "mysql", "Organize and query data in relational databases."], ["SQL", "postgresql", "Retrieve, combine and analyze data using database queries."], ["GitHub", "github", "Collaborate on code and manage project repositories."], ["Git", "git", "Track changes and manage versions of your work."], ["Bootstrap", "bootstrap", "Build responsive layouts using a frontend component toolkit."], ["WordPress", "wordpress", "Create and manage websites using a content management system."], ["PHP", "php", "Build dynamic server-side websites and applications."],
  ["Python", "python", "Write programs for automation, data analysis and application development."], ["Excel", "microsoftexcel", "Organize data, use formulas and explore information in spreadsheets."], ["Power BI", "powerbi", "Turn data into interactive reports and visual dashboards."], ["Tableau", "tableau", "Explore data and communicate findings through visualizations."], ["Pandas", "pandas", "Clean, transform and analyze structured data in Python."], ["NumPy", "numpy", "Work with numerical arrays and computations in Python."],
  ["Figma", "figma", "Create interface layouts, prototypes and collaborative design files."], ["After Effects", "adobeaftereffects", "Create motion graphics, animation and visual effects."], ["Premiere Pro", "adobepremierepro", "Edit video, arrange sequences and prepare finished content."], ["Blender", "blender", "Model, animate and render three-dimensional scenes."], ["AutoCAD", "autocad", "Create precise technical drawings and drafting layouts."], ["Google Analytics", "googleanalytics", "Understand website traffic and measure audience behaviour."], ["Google Ads", "googleads", "Plan and manage digital advertising campaigns."], ["Linux", "linux", "Explore the operating system and command-line workflows."], ["Docker", "docker", "Package applications and their dependencies into containers."], ["AWS", "amazonwebservices", "Explore cloud infrastructure and services."], ["Kubernetes", "kubernetes", "Manage and orchestrate containerized applications."],
] as const;
const graphicTools = [
  ["Adobe Photoshop", "photoshop", "Photo editing and retouching"],
  ["Adobe Illustrator", "illustrator", "Vector graphics and logos"],
  ["Adobe InDesign", "indesign", "Magazine and brochure design"],
  ["Figma", "figma", "UI/UX design and wireframes"],
  ["Canva Pro", "canva", "Social media creatives"],
  ["After Effects", "aftereffects", "Motion graphics and animation"],
  ["Premiere Pro", "premierepro", "Video editing"],
  ["Typography", "typography", "Fonts and text styling"],
  ["Branding", "branding", "Identity design"],
  ["Print Design", "print", "Marketing materials"],
] as const;
function matches(text: string, name: string) { return new RegExp(`(^|[^a-z])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`, "i").test(text); }
export default function CourseLanding({ title, description, image, imageAlt, topics, faqs, slug }: Props) {
  const text = [title, description, ...topics.map(t => `${t.title} ${t.detail}`)].join(" ");
  const selected = slug === "foundation-graphic" ? graphicTools : tools.filter(([name]) => matches(text, name));
  const courseName = title.split(" | ")[0];
  return <main className={`${styles.page} ${styles.graphicPage} ${slug === "foundation-graphic" ? "" : styles.otherCourse}`} data-graphic-course="">
    <section className={styles.hero}><div className={styles.heroInner}><div className={styles.heroCopy}><p className={styles.eyebrow}>LEARN WITH NETCODER <span>✳</span> BUILD YOUR FUTURE</p><h1>{slug === "foundation-graphic" ? "Foundation Graphic Design Training Program" : title.split(" | ")[0]}</h1>{slug === "foundation-graphic" ? <div className={styles.lead}><p>Learn to turn ideas into clear, memorable visuals with Netcoder Technology’s Foundation Graphic Design course in Dharamshala. Create designs for brands, social media, and digital campaigns.</p><p>Build your skills in <strong>Photoshop, Illustrator, typography, color, layout, and logo design</strong> through practical projects and expert guidance. You’ll finish with a portfolio that shows what you can create.</p></div> : <p className={styles.lead}>{description.split(/(?<=\.)\s+/).slice(0, 2).join(" ")}</p>}<div className={styles.actions}><Link className={styles.primary} href={`/contact?course=${slug}`}>Enquire about the course ↗</Link><a className={styles.secondary} href="#course-outline">Explore the curriculum ↓</a></div>{slug !== "foundation-graphic" && <div className={styles.heroMeta}><span>✦ Practical learning</span><span>✦ Guided training</span><span>✦ Build your skills</span></div>}</div><div className={styles.heroArt}><div className={styles.artLabel}>YOUR LEARNING<br />STARTS HERE <span>↗</span></div><img src={image} alt={imageAlt} width="760" height="520" /><div className={styles.artBottom}><span>LEARN → PRACTICE → GROW</span><span>NETCODER</span></div></div></div></section>
    <div className={styles.strip}><span>LEARN THE FOUNDATIONS</span><span>✳</span><span>BUILD PRACTICAL SKILLS</span><span>✳</span><span>EXPLORE YOUR POTENTIAL</span></div>
    {slug === "foundation-graphic" && <GraphicRoadmap />}
    {slug !== "foundation-graphic" && <section className={styles.intro}><div><p className={styles.eyebrow}>01 / ABOUT THE COURSE</p><h2>Build knowledge that <em>moves you forward.</em></h2><img className={styles.introImage} src={image} alt={imageAlt} loading="lazy" /></div><div><p className={styles.bigText}>Learn the concepts and put them into practice.</p><p>{description}</p></div></section>}
    {selected.length > 0 && <section className={styles.tools}><div className={styles.sectionTop}><div><p className={styles.eyebrow}>{slug === "foundation-graphic" ? "01" : "02"} / THE TOOLKIT</p><h2>Tools & technologies <em>you’ll explore.</em></h2></div><p>Discover the tools and technologies mentioned in this course and how they support your learning.</p></div><div className={styles.toolGrid}>{selected.map(([name, icon, detail]) => <article className={styles.tool} key={name}><span className={styles.toolIcon}><ToolIcon name={name} icon={icon} /></span><h3>{name}</h3><p>{detail}</p><span className={styles.toolArrow}>↗</span></article>)}</div></section>}
    {slug === "foundation-graphic" && <section className={styles.industryDemand}><div className={styles.industryDemandInner}><p className={styles.industryDemandEyebrow}>Industry demand</p><h2>Graphic Designers Are Among The Most In-Demand Creative Professionals In Today’s Digital World.</h2><p className={styles.industryDemandIntro}>Businesses, startups, agencies, e-commerce brands, and content creators rely on graphic designers for branding, marketing, social media, advertising, and visual communication.</p><div className={styles.industryStats}><article><strong>35%</strong><span>Growth in digital design careers over the next few years</span></article><article><strong>50K+</strong><span>Graphic design job opportunities available across India</span></article><article><strong>₹3L–8L</strong><span>Average annual salary range for graphic designers</span></article><article><strong>9 In 10</strong><span>Businesses actively use design for branding and marketing</span></article></div><p className={styles.industryDemandOutro}>Graphic design skills are no longer optional — every modern business needs creative visual content to attract customers and build brand identity.</p></div></section>}
    {slug !== "foundation-graphic" && <section className={styles.industryDemand}><div className={styles.industryDemandInner}><p className={styles.industryDemandEyebrow}>Build practical skills</p><h2>Grow your skills in {courseName}.</h2><p className={styles.industryDemandIntro}>{description.split(/(?<=\.)\s+/)[0]}</p><div className={styles.industryStats}>{topics.slice(0, 4).map((topic) => <article key={topic.title}><strong>{topic.title}</strong><span>{topic.detail}</span></article>)}</div></div></section>}
    <CourseCompanies />
    {slug !== "foundation-graphic" && <CourseSubwayRoadmap slug={slug} />}
    <LearnerStories />
    {slug === "foundation-graphic" && <div className={styles.placedStudents}><PlacedStudentsSection /></div>}
    <section className={styles.outline} id="course-outline"><div className={styles.sectionTop}><div><p className={styles.eyebrow}>{slug === "foundation-graphic" ? "02" : "03"} / YOUR LEARNING PATH</p><h2>Explore the <em>curriculum.</em></h2></div><p>Get to know the concepts and practical topics covered throughout the course.</p></div><div className={styles.curriculumLayout}>
      <ol className={styles.curriculumCards}>{topics.map((topic, index) => <li key={topic.title} className={styles.curriculumCard}><span className={styles.curriculumNumber}>{index + 1}.</span><div><h3>{topic.title}</h3><p>{topic.detail}</p></div></li>)}</ol>
      <aside className={styles.curriculumAside} aria-label="Course information">
        {slug === "foundation-graphic" && <div className={styles.curriculumPanel}><h3>Eligibility</h3><p>12th, equivalent and above</p></div>}
        <div className={styles.curriculumPanel}><h3>Course brochure</h3><p>Get in touch to learn more about the course and request a brochure.</p><Link className={styles.brochureLink} href={`/contact?course=${slug}`}>Request brochure <span aria-hidden="true">↗</span></Link></div>
        <div className={styles.curriculumPanel}><h3>What you’ll learn</h3><ul className={styles.learnList}>{(slug === "foundation-graphic" ? ["Understand core design principles", "Work with industry-standard tools", "Create stunning visual designs", "Build a professional portfolio", "Prepare for real-world projects"] : topics.slice(0, 5).map(topic => topic.title)).map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className={styles.curriculumPanel}><h3>Course highlights</h3><div className={styles.highlightGrid}><div><span>✦</span><strong>{topics.length}</strong><small>Learning topics</small></div><div><span>▧</span><strong>{selected.length}</strong><small>Tools & skills</small></div></div></div>
      </aside>
    </div></section>
    {faqs.length > 0 && <section className={styles.faq}><div><p className={styles.eyebrow}>{slug === "foundation-graphic" ? "03" : "04"} / GOOD TO KNOW</p><h2>Questions? <em>Let’s answer them.</em></h2><p>Explore answers to common questions about this course.</p></div><div className={styles.faqList}>{faqs.map((faq, index) => <FaqItem key={faq.question} question={faq.question} answer={faq.answer} defaultOpen={slug === "foundation-graphic" && index === 0} />)}</div></section>}
    {slug === "foundation-graphic" && <FoundationBlogCards />}
  </main>;
}
