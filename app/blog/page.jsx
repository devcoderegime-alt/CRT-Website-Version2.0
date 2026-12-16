import Script from "next/script";
import BlogPage from "@/components/pages/blog/BlogPage";

export const metadata = {
  title: "Code Regime Blog | Tech Insights & Dev Updates",
  description: "Development guides, technology insights and product updates from Code Regime Technologies.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Code Regime Blog | Tech Insights & Dev Updates", url: "/blog" },
};

export default function BlogPageRoute() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/blog.css" precedence="default" />
      <BlogPage />
      {/* The page's interactive pieces run from its original script. */}
      <Script src="/legacy/blog.js" strategy="afterInteractive" />
    </>
  );
}
