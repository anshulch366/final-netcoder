import { pageMetadata } from "@/app/site-metadata";
import ContactClient from "./ContactClient";

export const metadata = pageMetadata(
  "/contact",
  "Contact Us | IT Courses & Digital Services in Dharamshala & Kangra",
  "Get in touch with Netcoder Technology in Dharamshala, Kangra, Himachal Pradesh for On-Campus & Online IT courses, mentorship, web/app development, UI/UX, and SEO/AEO services.",
);

export default function ContactPage() {
  return <ContactClient />;
}
