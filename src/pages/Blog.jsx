import { BlogArticleGrid, BlogSubscribeForm } from "../components/BlogContent";
import SectionHeading from "../components/SectionHeading";
import usePageTitle from "../hooks/usePageTitle";

export default function Blog() {
  usePageTitle("Blog");

  return (
    <section className="page section blog-section">
      <SectionHeading
        eyebrow="My Articles & Tutorials"
        title="Blog"
        description="Tips, tutorials and insights about web development, programming and technology."
      />
      <BlogArticleGrid />
      <BlogSubscribeForm idPrefix="subscribeEmail" />
    </section>
  );
}
