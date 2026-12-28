import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "DevOps Course in Dharamshala | DevOps Training Program", description: "" };

const courseHeading = "DevOps Course in Dharamshala | DevOps Training Program";
const courseDescription = "DevOps is transforming the way modern applications are developed, deployed, and managed in today’s technology industry. Netcoder Technology’s DevOps course is designed to help students and IT professionals build practical skills in automation, cloud infrastructure, continuous integration, deployment pipelines, and system management. The training program covers Linux fundamentals, Git & GitHub, Docker, Kubernetes, Jenkins, CI/CD pipelines, cloud deployment concepts, automation workflows, and infrastructure management through live practical sessions and real-world projects. Students gain hands-on experience working with modern DevOps tools and deployment environments used across the software industry. With practical training, project-based learning, and expert mentorship, this program helps learners prepare for careers in DevOps engineering, cloud operations, automation, and modern software deployment environments.";
const courseImage = "/site-assets/images/Uploading-amico.webp";
const courseImageAlt = "DevOps Course";
const courseTopics = [
  {
    "title": "Introduction to DevOps",
    "detail": "DevOps is a cultural and technical approach that bridges the gap between software development and IT operations. This module covers DevOps lifecycle, principles, benefits, and real-world use cases, helping learners understand how organizations deliver software faster and more reliably."
  },
  {
    "title": "Linux Fundamentals & Networking",
    "detail": "Linux is the backbone of most DevOps environments. This module teaches command-line operations, file systems, permissions, process management, and basic networking concepts essential for managing servers and cloud systems."
  },
  {
    "title": "Version Control with Git & GitHub",
    "detail": "Version control is crucial for tracking code changes and collaboration. Learn Git commands, branching strategies, merging, and how to manage repositories using GitHub for efficient team workflows."
  },
  {
    "title": "Continuous Integration & Continuous Deployment (CI/CD)",
    "detail": "CI/CD automates the process of building, testing, and deploying applications. This module introduces tools like Jenkins, pipelines, and automation techniques to ensure faster and error-free deployments."
  },
  {
    "title": "Containerization with Docker",
    "detail": "Containerization with Docker enables consistent application deployment across different environments. This module covers Docker fundamentals, container management, image creation, and orchestration techniques for scalable and portable applications"
  },
  {
    "title": "Container Orchestration with Kubernetes",
    "detail": "Kubernetes helps manage and scale containerized applications. This module covers pods, services, deployments, and cluster management for handling large-scale applications efficiently."
  },
  {
    "title": "DCloud Computing (AWS / Azure / GCP)",
    "detail": "Cloud platforms are essential for modern DevOps. Learn to deploy applications, manage servers, storage, and networking using popular cloud providers like AWS, Microsoft Azure, or Google Cloud."
  },
  {
    "title": "Infrastructure as Code (IaC)",
    "detail": "Infrastructure as Code allows you to manage infrastructure using code. This module introduces tools like Terraform and Ansible to automate provisioning and configuration of servers."
  },
  {
    "title": "Monitoring, Logging & Security",
    "detail": "Industry immersion involves deeply engaging with the workings, practices, and culture of a specific industry. This typically includes gaining firsthand experience through internships, job shadowing, or networking events to understand the challenges, trends, and dynamics within the industry.A final project is the culmination of academic or professional studies, where individuals showcase their skills, knowledge, and creativity by completing a significant piece of work."
  },
  {
    "title": "Real-Time Projects & Industry Exposure",
    "detail": "Industry immersion involves deeply engaging with the workings, practices, and culture of a specific industry. This typically includes gaining firsthand experience through internships, job shadowing, or networking events to understand the challenges, trends, and dynamics within the industry.A final project is the culmination of academic or professional studies, where individuals showcase their skills, knowledge, and creativity by completing a significant piece of work."
  }
];
const courseFaqs = [
  {
    "question": "Who can join the DevOps course?",
    "answer": "This DevOps course is ideal for beginners, IT students, software developers, system administrators, and working professionals who want to build a career in cloud computing, automation, and modern software deployment practices."
  },
  {
    "question": "Do I need coding experience to learn DevOps?",
    "answer": "No prior coding experience is required to start learning DevOps. Basic knowledge of computers is enough. However, having some understanding of programming or Linux can be helpful and will be covered during the course."
  },
  {
    "question": "Which tools and technologies will I learn in this course?",
    "answer": "You will learn industry-demand tools like Git & GitHub, Docker, Kubernetes, Jenkins, Terraform, Ansible, and cloud platforms such as AWS, Azure, or Google Cloud, along with CI/CD pipelines and automation techniques."
  },
  {
    "question": "What career opportunities are available after completing DevOps training?",
    "answer": "After completing this course, you can apply for roles like DevOps Engineer, Cloud Engineer, Site Reliability Engineer (SRE), System Administrator, and Automation Engineer in top IT companies and startups."
  },
  {
    "question": "Will I get certification and practical experience?",
    "answer": "Yes, you will receive an industry-recognized certification along with hands-on experience through real-time projects, live deployments, and practical assignments to build a strong portfolio."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="devops-course" />;
}
