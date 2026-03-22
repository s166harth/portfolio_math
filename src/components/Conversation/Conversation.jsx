import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Conversation({ posts }) {
  const [selectedPost, setSelectedPost] = useState(null);
  const [randomPost, setRandomPost] = useState(null);

  if (!posts?.length) return null;

  const getRandomPost = () => {
    const random = posts[Math.floor(Math.random() * posts.length)];
    setRandomPost(random);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="conversation" className="py-24 md:py-32 bg-[#fef9e6] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-heading font-semibold mb-4 text-[#8B5A2B]">
              <span className="italic">Conversation</span>
            </h2>
            <p className="text-lg text-[#8B5A2B]/70 max-w-2xl">
              Random musings, thoughts, and explorations on mathematics and beyond.
            </p>
          </div>
          <button
            onClick={getRandomPost}
            className="px-6 py-3 rounded-full border border-[#C27B66] text-[#C27B66] text-sm uppercase tracking-widest hover:bg-[#C27B66] hover:text-white transition-all duration-300"
          >
            Random Post
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className={`bg-white rounded-3xl p-8 border border-[#E6E2DA] transition-all duration-500 hover:-translate-y-2 hover:shadow-large ${index % 2 === 1 ? 'md:translate-y-8' : ''}`}
            >
              <div className="mb-4">
                <svg className="w-8 h-8 text-[#C27B66]/30" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3 text-[#5D4037]">
                {post.title}
              </h3>
              <p className="text-[#8B5A2B]/80 text-sm leading-relaxed mb-4 line-clamp-3">
                {post.description}
              </p>
              {post.date && (
                <time className="text-xs text-[#C27B66] uppercase tracking-wider block mb-4">
                  {formatDate(post.date)}
                </time>
              )}
              <button
                onClick={() => setSelectedPost(post)}
                className="text-sm text-[#C27B66] hover:text-[#a66355] transition-colors duration-300"
              >
                Read more →
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedPost && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5D4037]/20 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="bg-[#fef9e6] rounded-3xl p-8 max-w-lg w-full shadow-xl max-h-[90vh] overflow-y-auto border border-[#E6E2DA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4">
              <svg className="w-10 h-10 text-[#C27B66]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <h3 className="text-2xl font-heading font-semibold mb-3 text-[#5D4037]">
              {selectedPost.title}
            </h3>
            <p className="text-[#8B5A2B]/80 leading-relaxed mb-4">
              {selectedPost.description}
            </p>
            {selectedPost.date && (
              <time className="text-sm text-[#C27B66] uppercase tracking-wider block mb-6">
                {formatDate(selectedPost.date)}
              </time>
            )}
            <div className="flex gap-4">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-6 py-3 rounded-full border border-[#C27B66] text-[#C27B66] text-sm uppercase tracking-widest hover:bg-[#C27B66] hover:text-white transition-all duration-300"
              >
                Close
              </button>
              <Link
                to={`/conversations/${selectedPost.id}`}
                className="px-6 py-3 rounded-full bg-[#C27B66] text-white text-sm uppercase tracking-widest hover:bg-[#a66355] transition-colors duration-300"
              >
                Read full post
              </Link>
            </div>
          </div>
        </div>
      )}

      {randomPost && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5D4037]/20 backdrop-blur-sm"
          onClick={() => setRandomPost(null)}
        >
          <div 
            className="bg-[#fef9e6] rounded-3xl p-8 max-w-lg w-full shadow-xl border border-[#E6E2DA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4">
              <svg className="w-10 h-10 text-[#C27B66]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <h3 className="text-2xl font-heading font-semibold mb-3 text-[#5D4037]">
              {randomPost.title}
            </h3>
            <p className="text-[#8B5A2B]/80 leading-relaxed mb-4">
              {randomPost.description}
            </p>
            {randomPost.date && (
              <time className="text-sm text-[#C27B66] uppercase tracking-wider block mb-6">
                {formatDate(randomPost.date)}
              </time>
            )}
            <button
              onClick={() => setRandomPost(null)}
              className="px-6 py-3 rounded-full bg-[#C27B66] text-white text-sm uppercase tracking-widest hover:bg-[#a66355] transition-colors duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
