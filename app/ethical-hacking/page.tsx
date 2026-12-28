import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "No.1 Ethical Hacking Training Institute in Dharamshala, Kangra, Himachal Pradesh.", description: "" };

const courseHeading = "Professional Ethical Hacking & Cyber Security Training";
const courseDescription = "Cyber security and ethical hacking are among the fastest-growing career fields in today’s digital technology industry. Netcoder Technology’s Ethical Hacking course in Dharamshala is designed to help students, IT learners, and professionals build practical cyber security and penetration testing skills used in modern security environments. The training program covers ethical hacking concepts, Linux fundamentals, penetration testing, network security, vulnerability assessment, cyber laws, security testing tools, and cyber defense techniques through practical assignments, live labs, and real-world security exercises. Students gain hands-on experience working with modern cyber security tools and ethical hacking methodologies used across industries. With project-based learning, practical labs, and expert mentorship, this program helps learners develop industry-ready skills for careers in cyber security, ethical hacking, information security, and network defense across Dharamshala, Himachal Pradesh, and beyond.";
const courseImage = "/site-assets/images/cyber-security.webp";
const courseImageAlt = "Ethical Hacking Course";
const courseTopics = [
  {
    "title": "Footprinting and Reconnaissance",
    "detail": "Creating a profile of a target system or network's operations, infrastructure, and security posture is known as fingerprinting. The techniques covered in this module include active strategies (like network scanning) and passive methods (like searching online sources) for obtaining useful information for later stages of ethical hacking."
  },
  {
    "title": "Scanning Networks",
    "detail": "The CompTIA Security+ SY0-601 certification training is covered in this course, with an emphasis on risk management, network security, and cryptography. Participants learn how to apply security measures and respond to threats through hands-on labs, equipping them with the skills necessary to properly protect digital assets."
  },
  {
    "title": "Enumeration",
    "detail": "Identifies possible attack vectors by extracting data about users and systems, such as usernames, group memberships, network resources, and more."
  },
  {
    "title": "System Hacking",
    "detail": "Methods for breaking into systems, such as using applications to get unauthorized access, escalating privileges, and cracking passwords."
  },
  {
    "title": "Malware Threats",
    "detail": "Investigates various malware (viruses, worms, Trojan horses, etc.) and their behaviors, emphasizing mitigation, analysis, and detection techniques."
  },
  {
    "title": "Sniffing",
    "detail": "Capturing and analyzing network traffic to intercept sensitive information, such as passwords or session tokens, transmitted over the network."
  },
  {
    "title": "Social Engineering",
    "detail": "Exploits human psychology to manipulate individuals into divulging confidential information or performing actions that compromise security."
  },
  {
    "title": "Denial of Service",
    "detail": "Techniques to disrupt or disable network services and resources, rendering them unavailable to legitimate users."
  },
  {
    "title": "Session Hijacking",
    "detail": "Seizing control of an active session between users, enabling an attacker to impersonate a legitimate user and gain unauthorized access."
  },
  {
    "title": "Hacking Web Servers",
    "detail": "Techniques to exploit vulnerabilities in web server software and configurations, including methods to secure servers against such attacks."
  },
  {
    "title": "Hacking Web Applications",
    "detail": "Identifies and exploits vulnerabilities in web applications, such as cross-site scripting (XSS), SQL injection, and session management flaws."
  },
  {
    "title": "SQL Injection",
    "detail": "Techniques for exploiting vulnerabilities in SQL databases, allowing attackers to execute arbitrary SQL commands to manipulate data or bypass authentication."
  },
  {
    "title": "Hacking Wireless Networks",
    "detail": "Explores weaknesses in wireless network security protocols (WEP, WPA, WPA2) and methods for securing wireless environments."
  },
  {
    "title": "Evading IDS, Firewalls, and Honeypots",
    "detail": "Techniques to bypass intrusion detection systems (IDS), firewalls, and honeypots to avoid detection while performing attacks."
  },
  {
    "title": "Buffer Overflow",
    "detail": "Exploitation of programming errors that allow an attacker to overwrite memory locations, potentially executing malicious code and gaining unauthorized access."
  },
  {
    "title": "Cryptography",
    "detail": "Covers cryptographic algorithms, protocols, and their vulnerabilities, with focus on encryption, decryption, and digital signatures."
  },
  {
    "title": "Penetration Testing",
    "detail": "Methodologies and tools for conducting ethical hacking assessments to identify and address vulnerabilities within an organization's security posture."
  },
  {
    "title": "Mobile Platform Hacking",
    "detail": "Security challenges specific to mobile devices and applications, including vulnerabilities, exploits, and best practices for mobile security."
  },
  {
    "title": "IoT Hacking",
    "detail": "Explores vulnerabilities and attacks targeting Internet of Things (IoT) devices, addressing security concerns in connected environments and devices."
  }
];
const courseFaqs = [
  {
    "question": "Is This Ethical Hacking Course Suitable For Beginners In Dharamshala?",
    "answer": "Yes, this program is designed for beginners, students, IT learners, and professionals in Dharamshala and Himachal Pradesh interested in cyber security and ethical hacking careers."
  },
  {
    "question": "Will I Learn Ethical Hacking Through Practical Labs?",
    "answer": "Yes, students gain hands-on experience through live labs, penetration testing exercises, vulnerability assessments, and practical cyber security activities."
  },
  {
    "question": "Which Cyber Security Tools & Technologies Are Covered?",
    "answer": "The training covers Linux, penetration testing tools, network security concepts, vulnerability assessment techniques, and cyber defense methodologies used in modern industries."
  },
  {
    "question": "Are Practical Security Projects Included In Training?",
    "answer": "Yes, students work on practical cyber security labs, real-world security scenarios, and ethical hacking exercises for hands-on industry exposure."
  },
  {
    "question": "Does Netcoder Provide Certification & Career Guidance?",
    "answer": "Yes, Netcoder Technology provides certification, practical mentorship, project guidance, and career support to help learners explore opportunities in cyber security and ethical hacking."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="ethical-hacking" />;
}
