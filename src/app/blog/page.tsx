import Link from 'next/link';

// Mock data for blog posts
export const posts = [
  { slug: 'post-1', title: 'Post 1' },
  { slug: 'post-2', title: 'Post 2' },
  { slug: 'post-3', title: 'Post 3' },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-4xl font-bold">Blog</h1>
      <ul className="mt-8 space-y-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="text-xl font-semibold text-blue-500 hover:underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
