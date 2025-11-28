'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Calendar, User } from 'lucide-react';

const posts = [
  {
    slug: 'connectivity-gap-africa',
    title: "Understanding Africa's Connectivity Gap",
    excerpt:
      "A deep dive into the challenges and opportunities in bridging Africa's digital divide.",
    author: 'Amara Mensah',
    date: '2025-02-15',
    category: 'Insights',
  },
  {
    slug: 'ai-connectivity-analysis',
    title: 'How AI is Revolutionizing Connectivity Analysis',
    excerpt:
      'Discover how machine learning algorithms are transforming how we understand network performance.',
    author: 'Alex Okonkwo',
    date: '2025-02-10',
    category: 'Technology',
  },
  {
    slug: 'government-role-connectivity',
    title: 'The Role of Government in Connectivity Planning',
    excerpt:
      'Why strategic government initiatives are crucial for infrastructure development.',
    author: 'David Kipchoge',
    date: '2025-02-05',
    category: 'Policy',
  },
  {
    slug: 'school-connectivity-impact',
    title: 'Impact of Connectivity on Educational Outcomes',
    excerpt:
      'Research findings on how reliable internet access improves learning outcomes.',
    author: 'Sarah Johnson',
    date: '2025-01-30',
    category: 'Research',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            SRCA
          </Link>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog</h1>
        <p className="text-lg text-muted-foreground">
          Insights, research, and perspectives on connectivity, technology, and
          digital transformation in Africa.
        </p>
      </section>

      {/* Featured Post */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
        <Link href={`/blog/${posts[0].slug}`}>
          <Card className="p-8 hover:shadow-lg transition cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded">
                {posts[0].category}
              </span>
              <span className="text-sm text-muted-foreground">Featured</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">{posts[0].title}</h2>
            <p className="text-lg text-muted-foreground mb-6">
              {posts[0].excerpt}
            </p>
            <div className="flex justify-between items-center">
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {posts[0].author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(posts[0].date).toLocaleDateString()}
                </span>
              </div>
              <ArrowRight className="w-5 h-5 text-primary" />
            </div>
          </Card>
        </Link>
      </section>

      {/* Blog Posts Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Latest Articles</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.slice(1).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="p-6 h-full hover:shadow-lg transition cursor-pointer flex flex-col">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 flex-grow">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 flex-grow">
                  {post.excerpt}
                </p>
                <div className="flex justify-between items-center text-sm text-muted-foreground border-t border-border pt-4">
                  <span>{post.author}</span>
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get the latest insights on connectivity and digital transformation
            in Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-border rounded-lg bg-background"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>Copyright 2025 SRCA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
