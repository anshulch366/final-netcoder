import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Cyber Security Course in Dharamshala, Kangra, H.P | Ethical Hacking Training", description: "" };

const courseHeading = "Cyber Security Course in Dharamshala, Kangra, H.P | Ethical Hacking Training";
const courseDescription = "Cyber Security is one of the most important technologies in today’s digital world as businesses focus on protecting data, networks, and online systems from cyber threats. Netcoder Technology’s Cyber Security Course in Dharamshala is designed for students, IT learners, and aspiring ethical hackers who want practical skills in cybersecurity and digital protection. Our program is ideal for learners searching for professional Cyber Security Training in Himachal Pradesh with practical learning experience. The training covers Ethical Hacking, Network Security, Penetration Testing, Kali Linux, Cyber Defense, Web Application Security, Vulnerability Assessment, and Security Tools through practical assignments and live projects. Students gain hands-on experience with modern cybersecurity techniques used in the IT industry. Through practical learning and industry-focused mentorship, learners understand how cyber attacks happen and how security professionals protect systems and digital infrastructure. Netcoder Technology’s Cyber Security Training in Himachal Pradesh helps students build technical confidence and career-ready skills for opportunities in cybersecurity, ethical hacking, and network security.";
const courseImage = "/site-assets/images/cyber-security.webp";
const courseImageAlt = "Complete Cyber Security Course";
const courseTopics = [
  {
    "title": "Certified Ethical Hacking",
    "detail": "Training in ethical hacking is offered in this course, which covers subjects like malware threats, system hacking, network scanning, and footprinting. In addition to gaining useful penetration testing skills, participants study hacker methodologies. Students gain the ability to evaluate and improve network security through practical labs, which makes them invaluable resources in the field of cybersecurity."
  },
  {
    "title": "CompTIA Security+ SY0-601",
    "detail": "The CompTIA Security+ SY0-601 certification training is covered in this course, with an emphasis on risk management, network security, and cryptography. Participants learn how to apply security measures and respond to threats through hands-on labs, equipping them with the skills necessary to properly protect digital assets."
  },
  {
    "title": "CISSP Training",
    "detail": "Comprehensive instruction in information security, including topics like risk management and cryptography, is provided by this CISSP course. The ability to plan and oversee security programs is acquired by participants. Students gain knowledge about asset protection, threat detection, and compliance through hands-on labs. By preparing students for the CISSP certification exam, this program validates their advanced information security knowledge."
  },
  {
    "title": "Certified Cloud Security Professional",
    "detail": "Cloud security fundamentals including architecture, data security, and identity management are covered in this CCSP course. Participants acquire expertise in cloud environment security through hands-on labs. By preparing students for the CCSP certification exam, this program attests to their proficiency with cloud security."
  },
  {
    "title": "Electives",
    "detail": "Use our Cyber Security course electives to expand your knowledge. Select from specialized subjects like cloud security, digital forensics, advanced cryptography, and security compliance. These electives give you the in-depth knowledge and practical skills you need to address particular cyber security issues and further your professional development."
  },
  {
    "title": "Certified Information Security Manager (CISM)",
    "detail": "With our Certified Information Security Manager (CISM) course, you can further your career. This program covers risk management, incident response, and security program development with an emphasis on managing and governing enterprise information security. Acquire the knowledge and skills required to oversee and lead information security teams and coordinate security plans with corporate goals."
  },
  {
    "title": "CompTIA Network+",
    "detail": "Use our CompTIA Network+ course to improve your networking abilities. Essential networking concepts, such as network configuration, management, and troubleshooting, are covered in this program. To enhance your IT networking career and get ready for the CompTIA Network+ certification, get practical experience with network devices, protocols, and security."
  }
];
const courseFaqs = [
  {
    "question": "What will I learn in this Cyber Security course?",
    "answer": "You will learn ethical hacking, penetration testing, Linux security, network security, vulnerability assessment, and practical cyber defense techniques."
  },
  {
    "question": "Is practical training included?",
    "answer": "Yes, the course includes live labs, hands-on assignments, and security testing exercises for real-world learning."
  },
  {
    "question": "Who can join this program?",
    "answer": "Students, beginners, IT learners, and professionals interested in cyber security and ethical hacking can join this course."
  },
  {
    "question": "What career opportunities are available?",
    "answer": "Students can explore roles in cyber security, ethical hacking, network security, and information security domains."
  },
  {
    "question": "Does Netcoder provide placement support?",
    "answer": "Yes, we provide career guidance, project support, and placement assistance for learners."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="cyber-security" />;
}
