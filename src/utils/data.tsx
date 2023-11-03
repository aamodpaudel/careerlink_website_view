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
