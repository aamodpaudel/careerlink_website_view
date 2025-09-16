import EmpoweringSection from "@/components/screens/about/empoweringSection";
import Philosophy from "@/components/screens/about/philosophy";
import WhySection from "@/components/screens/about/whySection";
import Contact from "@/components/screens/contact";
import Head from "next/head";
export const metadata = {
  title: "About Careerlink - AI Careers & Training",
  description:
    "Learn about Careerlink, your platform for AI-powered career growth, jobs, and training.",
  keywords: [
    "Careerlink",
    "AI",
    "Jobs",
    "Career",
    "AI Training",
    "AI Careers",
    "AI Community",
    "AI Hub",
    "AI Circle",
    "TSC",
    "About",
  ],
  alternates: { canonical: "https://careerlink.ai/about" },
};

export default function About() {
  return (
    <>
      <WhySection />
      <Philosophy />
      <EmpoweringSection />
      <Head>
        <title>About Careerlink - AI Careers & Training</title>
        <meta
          name="description"
          content="Learn about Careerlink, your platform for AI-powered career growth, jobs, and training."
        />
        <meta
          name="keywords"
          content="Careerlink, About, AI, Jobs, Career, AI Training, AI Careers, AI Community"
        />
        <meta
          property="og:title"
          content="About Careerlink - AI Careers & Training"
        />
        <meta
          property="og:description"
          content="Learn about Careerlink, your platform for AI-powered career growth, jobs, and training."
        />
        <meta
          property="og:image"
          content="https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"
        />
        <meta property="og:url" content="https://careerlink.ai/about" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="About Careerlink - AI Careers & Training"
        />
        <meta
          name="twitter:description"
          content="Learn about Careerlink, your platform for AI-powered career growth, jobs, and training."
        />
        <meta
          name="twitter:image"
          content="https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"
        />
        <link rel="canonical" href="https://careerlink.ai/about" />
        {/* Structured Data: Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Careerlink",
              url: "https://careerlink.ai/",
              logo: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
              sameAs: [
                "https://www.instagram.com/careerlink_ai/",
                "https://www.linkedin.com/in/careerlink-ai-868322356/",
              ],
              description:
                "Learn about Careerlink, your platform for AI-powered career growth, jobs, and training.",
            }),
          }}
        />
      </Head>
      <Contact />
    </>
  );
}
