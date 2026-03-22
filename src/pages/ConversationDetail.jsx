import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../hooks/useData';

export function ConversationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading, error, data } = useData();
  
  const post = data?.conversations?.find((p) => p.id === parseInt(id));

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-accent">Post not found.</p>
        <Link to="/conversations" className="ml-4 text-primary">Back to Conversations</Link>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 bg-[#fef9e6] min-h-screen">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-sm text-[#8B5A2B]/60 hover:text-[#8B5A2B] transition-colors duration-300 flex items-center gap-2"
        >
          <span>←</span> Back
        </button>

        <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#E6E2DA] shadow-large">
          <div className="mb-6">
            <svg className="w-10 h-10 text-[#C27B66]/30" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          <h1 className="text-3xl md:text-4xl font-heading font-semibold mb-4 text-[#5D4037]">
            {post.title}
          </h1>

          {post.date && (
            <time className="text-sm text-[#C27B66] uppercase tracking-wider block mb-8">
              {formatDate(post.date)}
            </time>
          )}

          <div className="prose prose-lg max-w-none text-[#8B5A2B]/80 leading-relaxed">
            <p>{post.content || post.description}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
