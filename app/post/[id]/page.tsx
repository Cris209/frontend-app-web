import { posts } from '@/data/posts'
import { notFound } from 'next/navigation'
import Link from 'next/link'

interface PostPageProps {
  params: {
    id: string
  }
}

export default function PostPage({ params }: PostPageProps) {
  const post = posts.find(p => p.id === params.id)

  if (!post) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Simple markdown-like parser for content
  const renderContent = (content: string) => {
    const lines = content.split('\n')
    const elements: JSX.Element[] = []
    let inCodeBlock = false
    let codeBlockContent: string[] = []
    let codeLanguage = ''

    lines.forEach((line, index) => {
      // Code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End code block
          elements.push(
            <div key={`code-${index}`} className="my-8 relative group">
              {codeLanguage && (
                <div className="absolute top-0 left-0 bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-t-lg font-mono">
                  {codeLanguage}
                </div>
              )}
              <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto border border-gray-800 shadow-xl">
                <code className="text-sm font-mono leading-relaxed">{codeBlockContent.join('\n')}</code>
              </pre>
            </div>
          )
          codeBlockContent = []
          inCodeBlock = false
        } else {
          // Start code block
          codeLanguage = line.replace('```', '').trim()
          inCodeBlock = true
        }
        return
      }

      if (inCodeBlock) {
        codeBlockContent.push(line)
        return
      }

      // Headings
      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={index} className="font-serif text-3xl font-bold text-gray-900 mt-12 mb-6 pt-8 border-t border-gray-200 first:mt-0 first:pt-0 first:border-0">
            {line.replace('## ', '')}
          </h2>
        )
        return
      }

      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={index} className="font-serif text-2xl font-bold text-gray-900 mt-8 mb-4">
            {line.replace('### ', '')}
          </h3>
        )
        return
      }

      // Bold text
      if (line.includes('**')) {
        const parts = line.split('**')
        const formattedLine = parts.map((part, i) => {
          if (i % 2 === 1) {
            return <strong key={i}>{part}</strong>
          }
          return part
        })
        elements.push(
          <p key={index} className="text-gray-700 leading-relaxed mb-4">
            {formattedLine}
          </p>
        )
        return
      }

      // Regular paragraphs
      if (line.trim()) {
        elements.push(
          <p key={index} className="text-gray-700 leading-relaxed mb-4">
            {line}
          </p>
        )
      } else {
        elements.push(<br key={index} />)
      }
    })

    return elements
  }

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

  const gradientClass = tagColors[post.tag] || 'from-primary-600 to-accent-600'

  return (
    <div className="min-h-screen py-16 bg-white">
      <div className="container-custom">
        {/* Back Button - Apple style */}
        <Link
          href="/"
          className="inline-flex items-center group text-gray-600 hover:text-gray-900 mb-12 apple-transition fade-in"
        >
          <svg
            className="w-5 h-5 mr-2 group-hover:-translate-x-1 apple-transition"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium text-sm">Volver</span>
        </Link>

        {/* Article Container - Apple style */}
        <article className="max-w-3xl mx-auto fade-in">
          {/* Header - Clean Apple style */}
          <div className="mb-12">
            <div className="mb-6">
              <span className="inline-block px-4 py-1.5 text-xs font-medium text-primary-600 bg-primary-50 rounded-full">
                {post.tag}
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold text-gray-900 mb-8 leading-[1.1] tracking-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-medium">
                  {post.author.charAt(0)}
                </div>
                <span className="font-medium">{post.author}</span>
              </div>
              <span className="text-gray-400">•</span>
              <span>{formatDate(post.date)}</span>
              <span className="text-gray-400">•</span>
              <span>{post.readTime} de lectura</span>
            </div>
          </div>

          {/* Content - Apple style typography */}
          <div className="prose prose-lg max-w-none 
            prose-headings:font-serif prose-headings:text-gray-900 prose-headings:font-semibold
            prose-p:text-gray-600 prose-p:leading-relaxed prose-p:text-[17px]
            prose-strong:text-gray-900 prose-strong:font-semibold
            prose-code:text-primary-600 prose-code:bg-primary-50 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-code:font-mono
            prose-pre:bg-gray-900 prose-pre:border-0 prose-pre:rounded-2xl prose-pre:shadow-sm
            prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-6
            prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-4">
            {renderContent(post.content)}
          </div>
        </article>

        {/* Related Posts Section - Apple style */}
        <div className="max-w-3xl mx-auto mt-32 fade-in">
          <h2 className="font-serif text-4xl font-semibold text-gray-900 mb-12 text-center tracking-tight">
            Artículos Relacionados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts
              .filter(p => p.id !== post.id && p.tag === post.tag)
              .slice(0, 2)
              .map((relatedPost, idx) => (
                <Link
                  key={relatedPost.id}
                  href={`/post/${relatedPost.id}`}
                  className="group apple-card p-8"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <span className="inline-block px-3 py-1 text-xs font-medium text-primary-600 bg-primary-50 rounded-full mb-4">
                    {relatedPost.tag}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-gray-900 mb-3 line-clamp-2 leading-tight">
                    {relatedPost.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                    {relatedPost.excerpt}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

