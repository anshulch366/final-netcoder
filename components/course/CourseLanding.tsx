import ToolIcon from "./ToolIcon";
import FaqItem from "./FaqItem";
import CourseCompanies from "./CourseCompanies";
import LearnerStories from "@/components/home/sections/LearnerStories";
import PlacedStudentsSection from "@/components/home/sections/PlacedStudentsSection";
import FoundationBlogCards from "./FoundationBlogCards";
import GraphicRoadmap, { type RoadmapStep } from "./GraphicRoadmap";
import Link from "next/link";
import styles from "@/app/foundation-graphic/page.module.css";

type Topic = { title: string; detail: string };
type Faq = { question: string; answer: string };
type IndustryDemandData = {
  eyebrow?: string;
  heading: string;
  intro: string;
  stats: { value: string; label: string }[];
  outro: string;
};
type Props = {
  title: string;
  heroTitleLines?: string[];
  description: string;
  heroDescription?: string;
  image: string;
  imageAlt: string;
  topics: Topic[];
  faqs: Faq[];
  slug: string;
  faqTitle?: string;
  faqDescription?: string;
  roadmapEyebrow?: string;
  roadmapTitle?: string;
  roadmapSteps?: RoadmapStep[];
  industryDemand?: IndustryDemandData;
};

const tools = [
  ["Photoshop", "adobephotoshop", "Edit images, create compositions and prepare visual assets."],
  ["Illustrator", "adobeillustrator", "Create vector illustrations, logos and scalable artwork."],
  ["Canva", "canva", "Create presentations, social content and visual layouts."],
  ["HTML", "html5", "Structure web pages with meaningful content and elements."],
  ["CSS", "css", "Style layouts and adapt interfaces to different screens."],
  ["JavaScript", "javascript", "Add interactivity and logic to web applications."],
  ["TypeScript", "typescript", "Add types to JavaScript for more maintainable applications."],
  ["React", "react", "Build interactive interfaces using reusable components."],
  ["Angular", "angular", "Build structured, component-based web applications."],
  ["Node.js", "nodedotjs", "Run JavaScript on the server and build backend services."],
  ["Express", "express", "Build web servers and APIs on Node.js."],
  ["MongoDB", "mongodb", "Store and query application data in a document database."],
  ["MySQL", "mysql", "Organize and query data in relational databases."],
  ["SQL", "postgresql", "Retrieve, combine and analyze data using database queries."],
  ["GitHub", "github", "Collaborate on code and manage project repositories."],
  ["Git", "git", "Track changes and manage versions of your work."],
  ["Bootstrap", "bootstrap", "Build responsive layouts using a frontend component toolkit."],
  ["WordPress", "wordpress", "Create and manage websites using a content management system."],
  ["PHP", "php", "Build dynamic server-side websites and applications."],
  ["Python", "python", "Write programs for automation, data analysis and application development."],
  ["Excel", "microsoftexcel", "Organize data, use formulas and explore information in spreadsheets."],
  ["Power BI", "powerbi", "Turn data into interactive reports and visual dashboards."],
  ["Tableau", "tableau", "Explore data and communicate findings through visualizations."],
  ["Pandas", "pandas", "Clean, transform and analyze structured data in Python."],
  ["NumPy", "numpy", "Work with numerical arrays and computations in Python."],
  ["Figma", "figma", "Create interface layouts, prototypes and collaborative design files."],
  ["After Effects", "adobeaftereffects", "Create motion graphics, animation and visual effects."],
  ["Premiere Pro", "adobepremierepro", "Edit video, arrange sequences and prepare finished content."],
  ["Blender", "blender", "Model, animate and render three-dimensional scenes."],
  ["AutoCAD", "autocad", "Create precise technical drawings and drafting layouts."],
  ["Google Analytics", "googleanalytics", "Understand website traffic and measure audience behaviour."],
  ["Google Ads", "googleads", "Plan and manage digital advertising campaigns."],
  ["Linux", "linux", "Explore the operating system and command-line workflows."],
  ["Docker", "docker", "Package applications and their dependencies into containers."],
  ["AWS", "amazonwebservices", "Explore cloud infrastructure and services."],
  ["Kubernetes", "kubernetes", "Deploy, scale and manage containers effortlessly."],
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

const uiUxTools = [
  ["Figma", "figma", "Create interface layouts, prototypes and collaborative design files."],
  ["Sketch", "sketch", "Design crisp UI interfaces, vector symbols and reusable components."],
  ["Adobe XD", "xd", "Design wireframes, interactive prototypes and screen flows."],
  ["Adobe Photoshop", "photoshop", "Edit photos, craft visual assets and polish UI graphics."],
  ["Adobe Illustrator", "illustrator", "Create scalable icons, vector illustrations and brand marks."],
  ["InVision", "invision", "Share interactive prototypes, gather feedback and review screens."],
  ["Miro", "miro", "Run collaborative user journey mapping and brainstorming boards."],
  ["Maze", "maze", "Test prototypes with real users and measure usability insights."],
  ["Canva", "canva", "Quickly build presentations, social visuals and design mockups."],
  ["Dribbble", "dribbble", "Showcase UI/UX projects, explore trends and connect with design teams."],
  ["Google Analytics", "googleanalytics", "Analyze user behavior and measure product design impact."],
] as const;

const webAppOnlineTools = [
  ["HTML", "html5", "Structure web pages with semantic content and elements."],
  ["CSS", "css", "Style responsive layouts that adapt to every screen size."],
  ["JavaScript", "javascript", "Add interactivity, async logic and dynamic behavior to apps."],
  ["React", "react", "Build modern interfaces using reusable components."],
  ["React Native", "react", "Build cross-platform iOS and Android apps with React."],
  ["Next.js", "nextjs", "Ship fast, SEO-friendly full-stack React applications."],
  ["Node.js", "nodedotjs", "Run JavaScript on the server and build scalable backends."],
  ["Express", "express", "Create REST APIs and backend services on Node.js."],
  ["MongoDB", "mongodb", "Store and query application data in a NoSQL database."],
  ["Git", "git", "Track changes and manage code versions across teams."],
  ["GitHub", "github", "Collaborate on code, reviews and project repositories."],
] as const;

const animationTools = [
  ["Autodesk Maya", "maya", "3D Modeling & Animation"],
  ["Blender", "blender", "3D Creation Suite"],
  ["After Effects", "aftereffects", "Motion Graphics & VFX"],
  ["Cinema 4D", "cinema4d", "3D Motion Design"],
  ["Adobe Photoshop", "photoshop", "Texture & Concept Art"],
  ["Premiere Pro", "premierepro", "Video Editing"],
  ["ZBrush", "zbrush", "Digital Sculpting"],
  ["2D Animation", "animation2d", "Frame-by-Frame & Rigging"],
  ["Substance Painter", "substance", "Texturing & Materials"],
  ["Storyboarding", "storyboarding", "Visual Storytelling"],
] as const;

const motionGraphicsTools = [
  ["After Effects", "aftereffects", "Motion Design & VFX"],
  ["Cinema 4D", "cinema4d", "3D Motion Graphics"],
  ["Premiere Pro", "premierepro", "Video Editing & Assembly"],
  ["Adobe Illustrator", "illustrator", "Vector Assets & Icons"],
  ["Adobe Photoshop", "photoshop", "Visual Asset Creation"],
  ["Adobe Audition", "audition", "Sound Design & Audio"],
  ["Figma", "figma", "Design Layouts"],
  ["Blender", "blender", "3D Animation & Rendering"],
  ["Lottie", "lottie", "Web Animations"],
  ["Media Encoder", "mediaencoder", "Rendering & Export"],
] as const;

function matches(text: string, name: string) {
  return new RegExp(`(^|[^a-z])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`, "i").test(text);
}

function splitHeadline(text: string): { title: string; accent: string } {
  const words = text.trim().split(/\s+/);
  if (words.length <= 1) return { title: text, accent: "" };
  const splitAt = words.length <= 3 ? words.length - 1 : words.length - 2;
  return {
    title: words.slice(0, splitAt).join(" "),
    accent: words.slice(splitAt).join(" "),
  };
}

function truncateSentence(text: string, maxLength = 130) {
  const firstSentence = text.split(/(?<=\.)\s+/)[0] || text;
  if (firstSentence.length <= maxLength) return firstSentence;
  const trimmed = firstSentence.slice(0, maxLength);
  const lastSpace = trimmed.lastIndexOf(" ");
  return `${(lastSpace > 40 ? trimmed.slice(0, lastSpace) : trimmed).replace(/[,;:\s]+$/, "")}...`;
}

function buildRoadmapSteps(topics: Topic[]): RoadmapStep[] {
  return topics.slice(0, 6).map((topic) => {
    const { title, accent } = splitHeadline(topic.title);
    return {
      title,
      accent,
      detail: truncateSentence(topic.detail, 140),
    };
  });
}

export default function CourseLanding({
  title,
  heroTitleLines,
  description,
  heroDescription,
  image,
  imageAlt,
  topics,
  faqs,
  slug,
  faqTitle = "Questions? Let’s answer them.",
  faqDescription = "Explore answers to common questions about this course.",
  roadmapEyebrow,
  roadmapTitle,
  roadmapSteps,
  industryDemand,
}: Props) {
  const isGraphic = slug === "foundation-graphic";
  const isGraphicIndustryDemand = isGraphic || slug === "graphic-and-web-designing";
  const text = [title, description, ...topics.map((t) => `${t.title} ${t.detail}`)].join(" ");
  const matchedTools = tools.filter(([name]) => matches(text, name));
  const selected = isGraphic
    ? graphicTools
    : slug === "ui-ux"
      ? uiUxTools
      : slug === "web-app-online"
        ? webAppOnlineTools
        : slug === "animation"
          ? animationTools
          : slug === "motion-graphics"
            ? motionGraphicsTools
          : slug === "web-development"
            ? matchedTools.filter(([name]) => name !== "Angular")
            : matchedTools;
  const courseName = title.split(" | ")[0];
  const shortCourseName = courseName.replace(/\s+in\s+Dharamshala.*$/i, "").replace(/\s+Training\s+Program$/i, "").trim();
  const leadSentences = description.split(/(?<=\.)\s+/).slice(0, 2).join(" ");
  const derivedSteps = roadmapSteps && roadmapSteps.length > 0 ? roadmapSteps : buildRoadmapSteps(topics);

  return (
    <main className={`${styles.page} ${styles.graphicPage}`} data-graphic-course="" data-course-slug={slug}>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>LEARN WITH NETCODER <span>✳</span> BUILD YOUR FUTURE</p>
            <h1>
              {heroTitleLines && heroTitleLines.length > 0
                ? heroTitleLines.map((line, index) => (
                    <span key={line}>
                      {line}
                      {index < heroTitleLines.length - 1 && <br />}
                    </span>
                  ))
                : isGraphic
                  ? "Foundation Graphic Design Training Program"
                  : courseName}
            </h1>
            {isGraphic ? (
              <div className={styles.lead}>
                <p>Learn to turn ideas into clear, memorable visuals with Netcoder Technology’s Foundation Graphic Design course in Dharamshala. Create designs for brands, social media, and digital campaigns.</p>
                <p>Build your skills in <strong>Photoshop, Illustrator, typography, color, layout, and logo design</strong> through practical projects and expert guidance. You’ll finish with a portfolio that shows what you can create.</p>
              </div>
            ) : (
              <p className={styles.lead}>{heroDescription ?? leadSentences}</p>
            )}
            <div className={styles.actions}>
              <Link className={styles.primary} href={`/contact?course=${slug}`}>Enquire about the course ↗</Link>
              <a className={styles.secondary} href="#course-outline">Explore the curriculum ↓</a>
            </div>
          </div>
          <div className={styles.heroArt}>
            <div className={styles.artLabel}>YOUR LEARNING<br />STARTS HERE <span>↗</span></div>
            <img src={image} alt={imageAlt} width="760" height="520" />
            {slug === "web-app-online" && (
              <div className={styles.webAppTechTags} aria-label="Course technologies">
                <span>HTML</span>
                <span>CSS</span>
                <span>MongoDB</span>
                <span>React</span>
                <span>JavaScript</span>
              </div>
            )}
            <div className={styles.artBottom}><span>LEARN → PRACTICE → GROW</span><span>NETCODER</span></div>
          </div>
        </div>
      </section>

      <div className={styles.strip}>
        <span>LEARN THE FOUNDATIONS</span><span>✳</span><span>BUILD PRACTICAL SKILLS</span><span>✳</span><span>EXPLORE YOUR POTENTIAL</span>
      </div>

      {/* 2. Roadmap */}
      {isGraphic ? (
        <GraphicRoadmap />
      ) : derivedSteps.length > 0 ? (
        <GraphicRoadmap
          eyebrow={roadmapEyebrow ?? "YOUR LEARNING JOURNEY"}
          title={roadmapTitle ?? `Your ${shortCourseName} roadmap`}
          steps={derivedSteps}
        />
      ) : null}

      {/* 3. Tools & Technologies */}
      {selected.length > 0 && (
        <section className={styles.tools}>
          <div className={styles.sectionTop}>
            <div>
              <p className={styles.eyebrow}>01 / THE TOOLKIT</p>
              <h2>Tools &amp; technologies <em>you’ll explore.</em></h2>
            </div>
            <p>Discover the tools and technologies mentioned in this course and how they support your learning.</p>
          </div>
          <div className={styles.toolGrid}>
            {selected.map(([name, icon, detail]) => (
              <article className={styles.tool} key={name}>
                <span className={styles.toolIcon}><ToolIcon name={name} icon={icon} /></span>
                <h3>{name}</h3>
                <p>{detail}</p>
                <span className={styles.toolArrow}>↗</span>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 4. Industry Demand */}
      {industryDemand ? (
        <section className={styles.industryDemand}>
          <div className={styles.industryDemandInner}>
            <p className={styles.industryDemandEyebrow}>{industryDemand.eyebrow ?? "Industry demand"}</p>
            <h2>{industryDemand.heading}</h2>
            <p className={styles.industryDemandIntro}>{industryDemand.intro}</p>
            <div className={styles.industryStats}>
              {industryDemand.stats.map((stat) => (
                <article key={stat.value}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
            <p className={styles.industryDemandOutro}>{industryDemand.outro}</p>
          </div>
        </section>
      ) : isGraphicIndustryDemand ? (
        <section className={styles.industryDemand}>
          <div className={styles.industryDemandInner}>
            <p className={styles.industryDemandEyebrow}>Industry demand</p>
            <h2>Graphic Designers Are Among The Most In-Demand Creative Professionals In Today’s Digital World.</h2>
            <p className={styles.industryDemandIntro}>Businesses, startups, agencies, e-commerce brands, and content creators rely on graphic designers for branding, marketing, social media, advertising, and visual communication.</p>
            <div className={styles.industryStats}>
              <article><strong>35%</strong><span>Growth in digital design careers over the next few years</span></article>
              <article><strong>50K+</strong><span>Graphic design job opportunities available across India</span></article>
              <article><strong>₹3L–8L</strong><span>Average annual salary range for graphic designers</span></article>
              <article><strong>9 In 10</strong><span>Businesses actively use design for branding and marketing</span></article>
            </div>
            <p className={styles.industryDemandOutro}>Graphic design skills are no longer optional — every modern business needs creative visual content to attract customers and build brand identity.</p>
          </div>
        </section>
      ) : (
        <section className={styles.industryDemand}>
          <div className={styles.industryDemandInner}>
            <p className={styles.industryDemandEyebrow}>Industry demand</p>
            <h2>{shortCourseName} Skills Are In High Demand Across Today’s Digital Industry.</h2>
            <p className={styles.industryDemandIntro}>{leadSentences}</p>
            <div className={`${styles.industryStats} ${styles.industryStatsText}`}>
              {topics.slice(0, 4).map((topic) => (
                <article key={topic.title}>
                  <strong>{topic.title}</strong>
                  <span>{truncateSentence(topic.detail, 95)}</span>
                </article>
              ))}
            </div>
            <p className={styles.industryDemandOutro}>Practical skills in {shortCourseName} help you work on real-world projects, build a strong portfolio, and prepare for modern career opportunities.</p>
          </div>
        </section>
      )}

      {/* 5. Student Placements & Industry Demand 02/02 */}
      <CourseCompanies />

      {/* 6. Hear it From Our Learners */}
      <LearnerStories />

      {/* 7. Placed Students */}
      <div className={styles.placedStudents}>
        <PlacedStudentsSection />
      </div>

      {/* 8. Explore the curriculum */}
      <section className={styles.outline} id="course-outline">
        <div className={styles.sectionTop}>
          <div>
            <p className={styles.eyebrow}>02 / YOUR LEARNING PATH</p>
            <h2>Explore the <em>curriculum.</em></h2>
          </div>
          <p>Get to know the concepts and practical topics covered throughout the course.</p>
        </div>
        <div className={styles.curriculumLayout}>
          <ol className={styles.curriculumCards}>
            {topics.map((topic, index) => (
              <li key={topic.title} className={styles.curriculumCard}>
                <span className={styles.curriculumNumber}>{index + 1}.</span>
                <div>
                  <h3>{topic.title}</h3>
                  <p>{topic.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className={styles.curriculumAside} aria-label="Course information">
            <div className={styles.curriculumPanel}>
              <h3>Eligibility</h3>
              <p>12th, equivalent and above</p>
            </div>
            <div className={styles.curriculumPanel}>
              <h3>Course brochure</h3>
              <p>Get in touch to learn more about the course and request a brochure.</p>
              <Link className={styles.brochureLink} href={`/contact?course=${slug}`}>Request brochure <span aria-hidden="true">↗</span></Link>
            </div>
            <div className={styles.curriculumPanel}>
              <h3>What you’ll learn</h3>
              <ul className={styles.learnList}>
                {(isGraphic
                  ? [
                      "Understand core design principles",
                      "Work with industry-standard tools",
                      "Create stunning visual designs",
                      "Build a professional portfolio",
                      "Prepare for real-world projects",
                    ]
                  : topics.slice(0, 5).map((topic) => topic.title)
                ).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.curriculumPanel}>
              <h3>Course highlights</h3>
              <div className={styles.highlightGrid}>
                <div><span>✦</span><strong>{topics.length}</strong><small>Learning topics</small></div>
                <div><span>▧</span><strong>{selected.length}</strong><small>Tools &amp; skills</small></div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 9. FAQs */}
      {faqs.length > 0 && (
        <section className={styles.faq}>
          <div>
            <p className={styles.eyebrow}>03 / GOOD TO KNOW</p>
            <h2>{faqTitle}</h2>
            <p className={styles.faqDescription}>{faqDescription}</p>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                defaultOpen={index === 0}
              />
            ))}
          </div>
        </section>
      )}

      {/* 10. Blogs & articles */}
      <FoundationBlogCards />
    </main>
  );
}
