import { careerlinkLogo, sdgLogo, starLogo } from ".";
import { AIdriven, Career, Circles, Network } from "../assets/icons";
import { FooterItemsType, ImageType, NavItemsType } from "../types";
export const herosectionJourneyData = [
  {
    src: "./images/books.png",
    title: "Build Your Playbook",
    description:
      "Take our the Career GPS and get insights and recommendations in your personalized career playbook.",
  },
  {
    src: "./images/people.png",
    title: "Find Your People",
    description:
      "Find your people with the power of AI-matchmaking to recommend Circles to join.",
  },
  {
    src: "./images/hands.png",
    title: "Join Circles",
    description:
      "Select a small team of the people working on the kinds of projects you want to work on.",
  },
  {
    src: "./images/feedback.png",
    title: "Get Feedback",
    description:
      "Get feedback and support from peers and mentors invested in your success.",
  },
  {
    src: "./images/possible.png",
    title: "Expand Your Possibilities",
    description:
      "Join new Circles and continue to build new relationships and skills at the same time.",
  },
];
export const featuresList = [
  {
    icon: <Circles />,
    title: "Personalized Career Navigation",
    description:
      "Your Career GPS assessment provides personalized guidance to achieve your long-term goals",
  },
  {
    icon: <Network />,
    title: "Microcommunities",
    description:
      "Expand your Join Circles for practical, project-based learning and build a portfolio with real-world relevance via social learning pathways",
  },
  {
    icon: <Career />,
    title: "360º Feedback and Guidance",
    description: "Get feedback from peers and mentors in our community",
  },
  {
    icon: <AIdriven />,
    title: "AI Built-In",
    description:
      "Get insights and personalized guidance in the moments that matter with our AI-powered platform.",
  },
];

export const heroSectionSlidingTexts = [
  "Where People Connect and Learn!",
  "Where Careers Take Flight!",
  "Learn and Build Your Career!",
];

export const orgImages: ImageType[] = [
  {
    src: sdgLogo,
    alt: "sdg",
  },
  {
    src: starLogo,
    alt: "star",
  },
];
export const TestimonialItems = [
  {
    logo: starLogo,
    description:
      "“Career Link has revolutionized the way we connect with top talent. Its innovative tools and vast network have elevated our recruitment efforts to new heights.”",
    name: "Natalie I. Cruz",
    profilePicture:
      "https://i0.wp.com/starscholars.org/wp-content/uploads/2022/06/Professional-pic.jpg?resize=150%2C150&ssl=1",
    position: "Director",
  },
  {
    logo: starLogo,
    description:
      "“Careerlink has revolutionized our organization. It's a unified hub for membership, resources, and initiatives. Thanks to Careerlink, our community thrives, and our gratitude is immeasurable.”",
    name: "Marvin Perry",
    profilePicture:
      "https://i0.wp.com/starscholars.org/wp-content/uploads/2019/11/Marvin-1.jpg?resize=150%2C150&ssl=1",
    position: "Vice President of Development",
  },
  {
    logo: careerlinkLogo,
    description:
      "“I can't thank Career Link enough for helping me find my dream job. The platform's search filters, AMA and personalized job recommendations were spot on!.”",
    name: "Arpan Pokharel",
    profilePicture:
      "https://avatars.githubusercontent.com/u/59884329?s=400&u=be7fbe30d706a0cc1f455c125d00f61ef4bbe97c&v=4",
    position: "Software Engineer",
  },
  {
    logo: sdgLogo,
    description:
      "“Careerlink platform's design and user experience has surpassed expectations in design and strategic functionality, playing a vital role in our talent acquisition and recruitment efforts.”",
    name: "Chris R. Glass",
    profilePicture:
      "https://i0.wp.com/starscholars.org/wp-content/uploads/2021/09/crglass_sq.jpg?resize=150%2C150&ssl=1",
    position: "Executive Vice President of Design and Strategic Initiatives",
  },
];

export const NavItemsData: NavItemsType[] = [
  {
    title: "About",
    path: "/about",
    type: "text",
  },
  {
    title: "FAQ",
    path: "/faq",
    type: "text",
  },
  {
    title: "Contact Us",
    path: "/contact",
    type: "button",
  },
];

export const FooterItemsData: FooterItemsType[] = [
  {
    title: "About",
    path: "/about",
  },
  {
    title: "FAQ",
    path: "/faq",
  },
  {
    title: "Privacy Policy",
    path: "/privacy-policy",
  },
];

export const UniqueSectionData = [
  {
    title: "You Are Our Focus",
    description:
      "Our platform is built around you as a person because we know that your success drives organizations' success.",
  },
  {
    title: "Career Building Never Stops",
    description:
      "We understand that careers are a lifelong journey, starting early and evolving constantly.",
  },
  {
    title: "Focus on Experience",
    description:
      "We believe in personalized experience where people learn from respected professionals in small, close-knit groups called Circles.",
  },
  {
    title: "Empowering Hidden Talents",
    description:
      "We empower underserved communities by providing hope, opportunities, and support to unlock their potential.",
  },
];

export const AboutPageBodyData = [
  {
    title: "Our Stories",
    subTitle: "“Embark on a Journey Through the Rich Tapestry of Our Stories”",
    description:
      "CareerLink is our answer to that yearning for guidance. Our mission is to empower students and early to mid-career professionals to build their careers from the very start. We don't just connect you; we provide the tools, wisdom, and connections needed to illuminate your career path.",
  },
  {
    title: "Our Vision",
    subTitle:
      "“Unveiling Our Vision: Illuminating the Path to Shape a Brighter Tomorrow”",
    description:
      "CareerLink is more than just a technology platform. It has been created from our passion to completely transform the career building process by focusing on individuals and their experience. We've been in your shoes, faced the early career crossroads, and wished we had a guiding star. Those moments of uncertainty, missed opportunities, and late realizations have inspired us. We've had those late-night conversations with countless professionals, and they all echoed the same sentiments - a small nudge, an early insight, a guiding hand would have made all the difference.",
  },
  {
    title: "Our Mission",
    subTitle: "“Embracing Our Mission: Empowering Change and Inspiring Impact”",
    description:
      "We envision a world where CareerLink is synonymous with career building. When you think about advancing your career, we want you to think about us. We're here to make the journey less daunting, and success more achievable. Your career is our mission, and we're here to help you reach your dreams.",
  },
];
export const FAQData = [
  {
    id: 1,
    question: "What is CareerLink, and why should I use it?",
    answer:
      "CareerLink is a revolutionary platform designed to empower individuals in building their careers on their own terms. We believe that your success drives organizational success. Whether you're just starting your career or looking to enhance it, CareerLink provides the community, tools, and support you need for a better way to build your career.",
  },
  {
    id: 2,
    question:
      "What sets CareerLink apart from other career development platforms?",
    answer:
      "CareerLink stands out for its focus on personalization, community, and continuous learning. We offer a Career GPS tool that provides personalized career guidance, microcommunities for project-based learning, 360º feedback from peers and mentors, and AI-powered insights. Unlike traditional platforms like LinkedIn, we are here to help you truly build your career, not just network.",
  },
  {
    id: 3,
    question: "How does the Career GPS tool work, and how can it benefit me?",
    answer:
      "Our Career GPS tool assesses your unique career goals and provides you with a personalized career playbook to help you achieve them. It's like having a GPS for your career, guiding you every step of the way to success.",
  },
  {
    id: 4,
    question: "Tell me more about these 'Circles' you mentioned.",
    answer:
      "Circles are small, close-knit groups of individuals working on similar projects or sharing common interests. They offer practical, project-based learning and allow you to build a portfolio with real-world relevance. Joining Circles is a great way to collaborate and network with like-minded professionals.",
  },
  {
    id: 5,
    question: "How can I get feedback and guidance on CareerLink?",
    answer:
      "You can get feedback and support from your peers and mentors within our community. Our platform is built around the idea that success is a collective effort, and we're here to facilitate that by connecting you with individuals who are invested in your success.",
  },
  {
    id: 6,
    question: "Is CareerLink limited to specific industries or professions?",
    answer:
      "Absolutely not! CareerLink is open to professionals from all industries and backgrounds. Our goal is to empower individuals from diverse fields, as we believe that every career journey is unique and deserves support.",
  },
  {
    id: 7,
    question:
      "Is CareerLink suitable for both job seekers and experienced professionals?",
    answer:
      "CareerLink caters to professionals at every stage of their careers. Whether you're a recent graduate or an experienced executive, our platform offers tools and resources to help you advance and enhance your career.",
  },
  {
    id: 8,
    question: "How does CareerLink empower underserved communities?",
    answer:
      "We are committed to providing hope, opportunities, and support to unlock the potential of underserved communities. We offer resources, mentorship, and a platform for individuals from all backgrounds to thrive.",
  },
  {
    id: 9,
    question: "How can organizations benefit from CareerLink?",
    answer:
      "CareerLink also supports visionary companies in pioneering the future of their industries. We offer opportunities for organizations to engage with and support their employees' career development, ultimately contributing to their success.",
  },
  {
    id: 10,
    question:
      "Is CareerLink a free platform, or are there subscription fees involved?",
    answer:
      "While some features on CareerLink may be available for free, we also offer premium subscription options with additional benefits. You can check our website or contact our support team for specific pricing details.",
  },
  {
    id: 11,
    question: "Where can I sign up for CareerLink and get more information?",
    answer:
      "You can sign up for CareerLink and find detailed information on our features and offerings by visiting our official website. Additionally, you can subscribe to our newsletter to receive the latest product news and updates. Rest assured, we prioritize your data privacy; you can read our privacy policy for more information.",
  },
];
