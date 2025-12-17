import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen py-24 bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header - Apple style */}
          <div className="text-center mb-24 fade-in">
            <h1 className="font-serif text-6xl md:text-7xl font-semibold text-gray-900 mb-8 tracking-tight">
              Sobre Mí
            </h1>
            <p className="text-xl text-gray-600 max-w-xl mx-auto font-light leading-relaxed">
              Conoce más sobre mi trayectoria, pasiones y el propósito detrás de este blog
            </p>
          </div>

          {/* Profile Section - Apple style */}
          <div className="mb-20 fade-in">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-12 mb-16">
              {/* Profile Image Placeholder */}
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-sm">
                <svg
                  className="w-20 h-20 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="font-serif text-4xl font-semibold text-gray-900 mb-3 tracking-tight">
                  Cristian Ruiz
                </h2>
                <p className="text-xl text-gray-600 mb-6 font-light">
                  Desarrollador Full Stack
                </p>
                <p className="text-gray-600 leading-relaxed text-lg max-w-2xl">
                  Apasionado por crear experiencias web excepcionales y compartir
                  conocimientos con la comunidad de desarrolladores. Creo en el poder
                  del código para transformar ideas en realidad.
                </p>
              </div>
            </div>

            {/* Bio Content - Apple style */}
            <div className="space-y-12">
              <div>
                <h3 className="font-serif text-3xl font-semibold text-gray-900 mb-6 tracking-tight">
                  Mi Historia
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                  Mi pasión por la tecnología me ha llevado a especializarme en el ecosistema JavaScript moderno, incluyendo React,
                  Next.js, Node.js y TypeScript.
                </p>

                <p className="text-gray-600 leading-relaxed text-lg">
                  Creé este blog como un espacio para compartir mis aprendizajes,
                  explorar nuevas tecnologías y ayudar a otros desarrolladores en su
                  camino. Creo firmemente en la importancia de la comunidad y el
                  conocimiento compartido.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-semibold text-gray-900 mb-8 tracking-tight">
                  Mis Intereses
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="apple-card p-8">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mr-4 shadow-sm">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 text-lg">Desarrollo Frontend</h4>
                        <p className="text-gray-600 text-[15px]">
                          React, Next.js, TypeScript, Tailwind CSS
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="apple-card p-8">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mr-4 shadow-sm">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 text-lg">Arquitectura de Software</h4>
                        <p className="text-gray-600 text-[15px]">
                          Diseño de sistemas escalables y mantenibles
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="apple-card p-8">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-2xl flex items-center justify-center mr-4 shadow-sm">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                          <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 text-lg">UI/UX Design</h4>
                        <p className="text-gray-600 text-[15px]">
                          Creación de interfaces intuitivas y accesibles
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="apple-card p-8">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-primary-400 rounded-2xl flex items-center justify-center mr-4 shadow-sm">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 text-lg">Comunidad</h4>
                        <p className="text-gray-600 text-[15px]">
                          Compartir conocimiento y mentoría
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links - Apple style */}
          <div className="apple-card p-12 text-center fade-in">
            <h3 className="font-serif text-3xl font-semibold text-gray-900 mb-4 tracking-tight">
              Conectemos
            </h3>
            <p className="text-gray-600 mb-10 text-lg max-w-xl mx-auto font-light">
              ¿Tienes alguna pregunta o quieres colaborar? ¡No dudes en contactarme!
            </p>
            <div className="flex justify-center space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gray-900 text-white rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md apple-transition"
                aria-label="GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md apple-transition"
                aria-label="Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md apple-transition"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-16 fade-in">
            <Link
              href="/"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 font-medium apple-transition"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M15 19l-7-7 7-7" />
              </svg>
              Volver
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

