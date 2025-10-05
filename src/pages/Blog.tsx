import Card from '../components/ui/Card';
import { blogPosts } from '../data/mockData';
import { BookOpen } from 'lucide-react';

const Blog = () => {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Edukasi & Blog</h1>
      <div className="max-w-4xl mx-auto space-y-8">
        {blogPosts.map(post => (
          <Card key={post.id} className="hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0 flex items-center justify-center bg-primary-100 rounded-lg w-full h-32 md:w-32 md:h-auto">
                <BookOpen className="w-12 h-12 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-primary">{post.category}</p>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">{post.title}</h2>
                <p className="mt-2 text-gray-600">{post.excerpt}</p>
                <a href="#" className="text-primary font-semibold mt-4 inline-block hover:underline">
                  Baca Selengkapnya &rarr;
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Blog;
