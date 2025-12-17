import Link from 'next/link'
import { Post } from '@/data/posts'

interface PostCardProps {
  post: Post
  index?: number
}

export default function PostCard({ post, index = 0 }: PostCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Gradient colors based on tag
  const tagColors: { [key: string]: string } = {
    'Next.js': 'from-blue-500 to-cyan-500',
    'CSS': 'from-pink-500 to-rose-500',
    'TypeScript': 'from-blue-600 to-indigo-600',
    'Performance': 'from-green-500 to-emerald-500',
    'Arquitectura': 'from-purple-500 to-violet-500',
    'API': 'from-orange-500 to-amber-500',
    'Testing': 'from-teal-500 to-cyan-500',
    'Accesibilidad': 'from-indigo-500 to-purple-500',
  }

  const gradientClass = tagColors[post.tag] || 'from-primary-500 to-accent-500'

  return (
    <Link 
      href={`/post/${post.id}`}
      className="group block h-full"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <article className="apple-card h-full flex flex-col overflow-hidden fade-in">
        {/* Image Placeholder with Gradient - Apple style */}
        <div className={`relative h-56 bg-gradient-to-br ${gradientClass} overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white/10 text-7xl font-light font-serif">
              {post.tag.charAt(0)}
            </div>
          </div>
          {/* Tag Badge - Minimalist */}
          <div className="absolute top-6 left-6">
            <span className="inline-block px-4 py-1.5 text-xs font-medium text-white bg-white/15 backdrop-blur-sm rounded-full">
              {post.tag}
            </span>
          </div>
        </div>

        {/* Content - Apple style spacing */}
        <div className="px-8 py-8 flex-grow flex flex-col">
          <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-4 line-clamp-2 leading-tight">
            {post.title}
          </h2>
          <p className="text-gray-600 mb-6 line-clamp-3 flex-grow leading-relaxed text-[15px]">
            {post.excerpt}
          </p>

          {/* Meta Information - Clean Apple style */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-medium">
                {post.author.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-gray-900 text-sm">{post.author}</span>
                <span className="text-xs text-gray-500">{formatDate(post.date)}</span>
              </div>
            </div>
            <span className="text-xs font-medium text-primary-600">{post.readTime}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

