import { posts } from '../page';

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const post = posts.find((post) => post.slug === slug);

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-4xl font-bold">{post?.title}</h1>
      <p className="mt-8">This is the content for the blog post.</p>
    </div>
  );
}
