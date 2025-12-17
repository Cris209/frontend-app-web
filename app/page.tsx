import { posts } from '@/data/posts'
import PostCard from '@/components/PostCard'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Apple style */}
      <section className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center fade-in">
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-semibold mb-8 leading-[1.1] tracking-tight">
              Bienvenido a{' '}
              <span className="gradient-text">
                Tech Blog
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed font-light max-w-2xl mx-auto">
              Descubre las últimas tendencias en desarrollo web, tecnologías modernas
              y mejores prácticas para construir aplicaciones de clase mundial.
            </p>
          </div>
        </div>
      </section>

      {/* Posts Section - Apple style with lots of space */}
      <section className="py-24">
        <div className="container-custom">
          <div className="text-center mb-20 fade-in">
            <h2 className="font-serif text-5xl md:text-6xl font-semibold text-gray-900 mb-6 tracking-tight">
              Artículos Destacados
            </h2>
            <p className="text-lg text-gray-600 max-w-xl mx-auto font-light">
              Explora nuestros artículos más recientes sobre desarrollo web y tecnología.
            </p>
          </div>

          {/* Posts Grid - Apple spacing */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <PostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

