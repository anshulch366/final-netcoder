import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Data Analytics Training in Dharamshala, Kangra, H.P | Power BI & SQL Training", description: "Join Netcoder Technology’s Data Analytics Course in Dharamshala, Kangra, H.P and learn Power BI, SQL, Excel, dashboard creation, data visualization, and business analytics with practical training." };

const courseHeading = "Data Analytics Course & Training";
const courseDescription = "Learn industry-focused Data Analytics skills with practical training in Power BI, SQL, Excel, dashboard creation, data visualization, and business reporting. Netcoder Technology helps students and professionals build real-world analytical skills through live projects and hands-on learning.";
const courseImage = "/site-assets/images/DataScience-BusinessAnalytics.webp";
const courseImageAlt = "Data Science & Business Analytics";
const courseTopics = [
  {
    "title": "Introduction to Data Analytics",
    "detail": "Understand the basics of data analytics, types of data, data lifecycle, and the role of a data analyst in organizations."
  },
  {
    "title": "Excel for Data Analysis",
    "detail": "Learn how to use Excel for data cleaning, sorting, filtering, pivot tables, and data visualization using charts and graphs."
  },
  {
    "title": "SQL for Data Analysis",
    "detail": "Work with databases using SQL. Learn to write queries, use joins, subqueries, and perform data extraction and manipulation."
  },
  {
    "title": "Python for Data Science",
    "detail": "Learn Python fundamentals and libraries like NumPy and Pandas to perform data analysis, data manipulation, and automation tasks."
  },
  {
    "title": "Data Cleaning & Preprocessing",
    "detail": "Understand how to handle missing values, remove duplicates, and prepare raw data for analysis."
  },
  {
    "title": "Exploratory Data Analysis (EDA)",
    "detail": "Analyze datasets using statistical techniques and visualization tools to discover patterns and trends."
  },
  {
    "title": "Data Visualization",
    "detail": "Create impactful visualizations using tools like Matplotlib, Seaborn, and Power BI to present insights clearly."
  },
  {
    "title": "Introduction to Machine Learning",
    "detail": "Learn basic machine learning concepts and simple models like Linear Regression for predictive analysis."
  },
  {
    "title": "Real-World Projects",
    "detail": "Work on real datasets to apply your skills and build a strong portfolio for job opportunities."
  }
];
const courseFaqs = [
  {
    "question": "What will I learn in this Data Analytics course?",
    "answer": "You will learn Excel, Power BI, SQL, dashboard creation, data visualization, reporting, and practical analytics skills through hands-on projects."
  },
  {
    "question": "Is this course suitable for beginners?",
    "answer": "Yes, the training program is designed for beginners, students, graduates, and professionals interested in analytics and data-driven careers."
  },
  {
    "question": "Which tools are covered in the training?",
    "answer": "The course covers Excel, Power BI, SQL, reporting tools, dashboard development, and data visualization techniques used in industries."
  },
  {
    "question": "Are practical projects included?",
    "answer": "Yes, students work on live assignments, dashboards, case studies, and practical analytics projects for real-world experience."
  },
  {
    "question": "What career opportunities are available after this course?",
    "answer": "Students can explore roles such as Data Analyst, Reporting Analyst, Business Analyst, Dashboard Developer, and Analytics Associate."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="data-analytics" />;
}
