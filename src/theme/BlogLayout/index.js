import { useLocation } from "@docusaurus/router";
import BlogLayout from "@theme-original/BlogLayout";

const headings = { blog: "Blog MT", newsy: "Newsy Gothic" };

export default function BlogLayoutWrapper({ children, ...props }) {
  const { pathname } = useLocation();
  const list = pathname.match(/^\/(blog|newsy)(?:\/page\/\d+)?\/?$/);
  return (
    <BlogLayout {...props}>
      {list && <h1 className="mt-page-heading">{headings[list[1]]}</h1>}
      {children}
    </BlogLayout>
  );
}
