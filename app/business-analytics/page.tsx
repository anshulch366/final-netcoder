import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Data Science & Business Analytics Course in Dharamshala Kangra H.P – Netcoder Technology", description: "Learn Data Science, Business Analytics, Python, Power BI, SQL, machine learning, and data visualization with practical training and real-world projects at Netcoder Technology." };

const courseHeading = "Data Science & Business Analytics";
const courseDescription = "Netcoder Technology offers a comprehensive Data Science & Business Analytics course in Dharamshala, Himachal Pradesh, designed for students and professionals who want to build careers in data-driven fields. As a trusted training institute in Dharamshala, we provide industry-oriented learning with practical projects, covering key areas such as Python programming, machine learning, data visualization, and business intelligence. Our expert instructors ensure that learners gain the skills required to analyze complex datasets, derive business insights, and become job-ready. Whether you are a beginner or looking to upgrade your career, this Data Science & Business Analytics training will help you unlock high-demand opportunities in IT and business sectors.";
const courseImage = "/site-assets/images/DataScience-BusinessAnalytics.webp";
const courseImageAlt = "Data Science & Business Analytics";
const courseTopics = [
  {
    "title": "Data viz in Power BI with DAX",
    "detail": "The fundamentals of utilizing Power BI for data analysis and visualization are covered in this module. You will perform ETL operations and connect to multiple data sources after configuring Power BI Desktop. For efficient data presentation and analysis, learn how to model your data, generate interactive dashboards and reports, and make use of cutting-edge features like custom charts and AI-driven insights."
  },
  {
    "title": "Data Retrieval and Processing using SSMS",
    "detail": "In this SQL course with SSMS, basic ideas and useful skills for database administration and querying are covered. Database design, SQL syntax, joins, subqueries, data retrieval (select statements), data manipulation (insert, update, delete), writing SQL queries, optimizing database performance, and effectively managing databases using SSMS are among the topics covered."
  },
  {
    "title": "Mathematics for Data Science",
    "detail": "A thorough introduction to analytics and statistics designed for data science applications is given in this course. Descriptive statistics, probability theory, data visualization techniques, regression analysis, hypothesis testing, and classification strategies are among the topics covered. Practical data science applications are emphasized, with practical exercises utilizing well-known tools like Python."
  },
  {
    "title": "Python for Data Science",
    "detail": "In order to improve data processing, participants learn functional programming techniques like map, filter, and lambda expressions. The implementation of hashmaps for effective data storage and retrieval is also covered in the curriculum. In addition, students practice building generators and iterators to handle large datasets and become proficient in serialization for data persistence. The principles of object-oriented programming are combined to create modular, reusable code."
  },
  {
    "title": "Advanced Data manipulation and EDA with Numpy and Pandas",
    "detail": "Participants gain knowledge of sophisticated pandas techniques, such as reshaping, merging, and aggregating datasets. They also look at data visualization, statistical analysis, and handling missing data as EDA techniques. Students learn how to use NumPy and pandas for complex data manipulation and deriving insights from data through practical exercises."
  }
];
const courseFaqs = [
  {
    "question": "What will I learn in this Data Science course?",
    "answer": "You will learn Python programming, data analysis, machine learning, Power BI, SQL, data visualization, and business intelligence concepts through practical projects and real-world datasets."
  },
  {
    "question": "Who can join this Business Analytics program?",
    "answer": "This course is suitable for students, graduates, working professionals, and beginners interested in data analysis, AI, machine learning, and business intelligence careers."
  },
  {
    "question": "Does the course include practical projects?",
    "answer": "Yes, the training includes hands-on assignments, case studies, dashboard creation, and real-world projects to help students gain practical industry experience."
  },
  {
    "question": "Which tools and technologies are covered?",
    "answer": "The course covers Python, Power BI, SQL, Excel, machine learning libraries, data visualization tools, and analytics techniques used in modern industries."
  },
  {
    "question": "What career opportunities are available after this course?",
    "answer": "After completing the program, students can explore roles such as Data Analyst, Business Analyst, Data Science Associate, BI Developer, and Machine Learning beginner-level positions."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="business-analytics" />;
}
