import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Data Science Course in Dharamshala | Netcoder Technology", description: "" };

const courseHeading = "Data Science Course in Dharamshala | Netcoder Technology";
const courseDescription = "Data Science, Machine Learning, and Artificial Intelligence are transforming today’s digital industry and creating high-demand career opportunities. Netcoder Technology’s Data Science, Machine Learning & AI Course in Dharamshala is designed for students, graduates, and professionals who want practical skills in analytics, AI, automation, and modern data technologies. This program is ideal for learners searching for professional Machine Learning & AI Training in Himachal Pradesh with industry-focused practical learning. The training covers Python programming, machine learning, artificial intelligence, generative AI basics, data visualization, predictive analytics, Power BI, and real-world AI projects through practical assignments and live project-based learning. Students gain hands-on experience with modern tools and technologies used in the data science and AI industry. Through practical training and industry mentorship, learners understand how businesses use AI and machine learning for automation, analytics, and intelligent decision-making. Netcoder Technology’s Data Science & AI Training in Himachal Pradesh helps students build analytical thinking, technical confidence, and career-ready skills for opportunities in AI, machine learning, data analytics, and modern technology industries.";
const courseImage = "/site-assets/images/machine-learning.webp";
const courseImageAlt = "Data Science & machine Learning";
const courseTopics = [
  {
    "title": "Data viz in Power BI with DAX",
    "detail": "Using Power BI for data analysis and visualization is covered in this module. It involves configuring Power BI Desktop, establishing connections to data sources, utilizing Power Query for ETL, and modeling data. Using resources like personalized charts and AI-driven insights, you will create dynamic dashboards and reports."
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
  },
  {
    "title": "Machine Learning with Python",
    "detail": "Essential algorithms such as decision trees, ensemble methods, SVMs, KNNs, clustering, linear and logistic regression, and ensemble methods are covered in this machine learning course. In addition to learning about model evaluation and hyperparameter tuning, participants also learn about theoretical underpinnings and practical application."
  },
  {
    "title": "Natural Language Processing with Spacy",
    "detail": "An extensive introduction to processing and analyzing text data is given in this course on Natural Language Processing (NLP) with spaCy. In order to perform tasks like tokenization, named entity recognition (NER), part-of-speech tagging (POS), dependency parsing, and sentiment analysis, participants learn how to use spaCy, a potent NLP library."
  },
  {
    "title": "Time Series Analysis with Python",
    "detail": "Time series analysis is the main topic of this Python course, which also covers preprocessing, visualization, and modeling using pandas, NumPy, and statsmodels. In addition to seasonal decomposition and anomaly detection, participants learn forecasting techniques such as ARIMA and SARIMA. Students obtain practical experience for real-world applications through projects."
  },
  {
    "title": "Model Selection , Feature Engineering and Hyperparameter Tuning",
    "detail": "The topics covered in this course include selecting, managing imbalanced data, hyperparameter tuning, and feature engineering. By preprocessing data, choosing pertinent features, and fine-tuning model parameters—especially for unbalanced datasets—participants learn how to maximize model performance. To address class imbalance, they investigate methods like resampling, ensemble approaches, and class weighting using Python libraries like scikit-learn."
  }
];
const courseFaqs = [
  {
    "question": "What Is The Difference Between Data Science, Machine Learning & AI?",
    "answer": "Data Science focuses on analyzing and interpreting data, Machine Learning helps systems learn patterns from data, and Artificial Intelligence enables machines to simulate intelligent decision-making and automation."
  },
  {
    "question": "Why Are AI & Machine Learning Important In Today’s Industry?",
    "answer": "Modern industries use AI and machine learning for automation, business analytics, recommendation systems, customer insights, prediction models, and intelligent software solutions."
  },
  {
    "question": "Will I Work On Real AI & Data Science Projects During Training?",
    "answer": "Yes, students work on live datasets, machine learning models, dashboards, AI-based problem-solving projects, and practical analytics assignments for real-world experience."
  },
  {
    "question": "Is Python Necessary For Learning AI & Data Science?",
    "answer": "Yes, Python is one of the most important programming languages for artificial intelligence, machine learning, automation, analytics, and data science because of its simplicity and powerful libraries."
  },
  {
    "question": "What Career Opportunities Are Available After This Course?",
    "answer": "After completing this program, learners can explore opportunities in Data Analytics, AI Engineering, Machine Learning, Business Intelligence, Automation Systems, Data Visualization, and modern technology-driven industries."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="data-science-machine-learning" />;
}
