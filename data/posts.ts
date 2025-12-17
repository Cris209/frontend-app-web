// Datos dummy para los posts del blog
export interface Post {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  tag: string
  readTime: string
}

export const posts: Post[] = [
  {
    id: '1',
    title: 'Introducción a Next.js 14: Nuevas Características y Mejoras',
    excerpt: 'Explora las últimas características de Next.js 14, incluyendo el App Router mejorado, Server Components optimizados y nuevas APIs que revolucionan el desarrollo web moderno.',
    content: `Next.js 14 ha llegado con una serie de mejoras significativas que están transformando la forma en que desarrollamos aplicaciones web modernas. En este artículo, profundizaremos en las características más destacadas.

## Server Components y App Router

Una de las características más importantes de Next.js 14 es la optimización del App Router. Los Server Components ahora ofrecen un mejor rendimiento al ejecutarse en el servidor, reduciendo el tamaño del bundle del cliente.

\`\`\`jsx
// Ejemplo de Server Component
export default async function Page() {
  const data = await fetch('https://api.example.com/data')
  const posts = await data.json()
  
  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
        </article>
      ))}
    </div>
  )
}
\`\`\`

## Mejoras en el Rendimiento

Next.js 14 incluye optimizaciones automáticas que mejoran el tiempo de carga y la experiencia del usuario. El nuevo sistema de caché es más inteligente y eficiente.

## Conclusión

Next.js 14 representa un paso importante hacia el futuro del desarrollo web, combinando rendimiento, facilidad de uso y características modernas.`,
    author: 'Carlos Rodríguez',
    date: '2024-01-15',
    tag: 'Next.js',
    readTime: '5 min'
  },
  {
    id: '2',
    title: 'Dominando Tailwind CSS: Guía Completa de Utilidades',
    excerpt: 'Aprende a aprovechar al máximo Tailwind CSS con esta guía completa que cubre desde los conceptos básicos hasta técnicas avanzadas de diseño responsive.',
    content: `Tailwind CSS se ha convertido en uno de los frameworks de CSS más populares gracias a su enfoque utility-first. En este artículo, exploraremos cómo dominar esta poderosa herramienta.

## Conceptos Fundamentales

Tailwind CSS utiliza un enfoque utility-first, lo que significa que construyes diseños complejos usando clases de utilidad predefinidas. Esto ofrece una flexibilidad increíble sin necesidad de escribir CSS personalizado.

\`\`\`html
<div class="flex items-center justify-between p-6 bg-white rounded-lg shadow-md">
  <h2 class="text-2xl font-bold text-gray-800">Título</h2>
  <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
    Acción
  </button>
</div>
\`\`\`

## Diseño Responsive

Una de las mayores ventajas de Tailwind es su sistema de breakpoints. Puedes crear diseños completamente responsive con facilidad usando prefijos como \`sm:\`, \`md:\`, \`lg:\`, etc.

## Personalización

Tailwind es altamente personalizable. Puedes modificar colores, espaciados, tipografías y más a través del archivo de configuración.`,
    author: 'María González',
    date: '2024-01-10',
    tag: 'CSS',
    readTime: '7 min'
  },
  {
    id: '3',
    title: 'TypeScript en React: Mejores Prácticas y Patrones',
    excerpt: 'Descubre cómo usar TypeScript efectivamente en proyectos React para mejorar la calidad del código, reducir errores y mejorar la experiencia de desarrollo.',
    content: `TypeScript ha revolucionado el desarrollo React al proporcionar tipado estático y mejores herramientas de desarrollo. En este artículo, compartiremos las mejores prácticas.

## Tipos Básicos de Componentes

Cuando trabajas con React y TypeScript, es importante definir correctamente los tipos de tus props:

\`\`\`tsx
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
  disabled?: boolean
}

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'primary',
  disabled = false 
}) => {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    >
      {label}
    </button>
  )
}
\`\`\`

## Hooks Tipados

Los hooks de React también se benefician del tipado de TypeScript. Asegúrate de definir correctamente los tipos de estado y efectos.

## Conclusión

TypeScript no solo mejora la calidad del código, sino que también mejora la experiencia de desarrollo con autocompletado y detección temprana de errores.`,
    author: 'Ana Martínez',
    date: '2024-01-05',
    tag: 'TypeScript',
    readTime: '6 min'
  },
  {
    id: '4',
    title: 'Optimización de Rendimiento en Aplicaciones Web Modernas',
    excerpt: 'Estrategias avanzadas para mejorar el rendimiento de tus aplicaciones web, incluyendo code splitting, lazy loading, y optimización de imágenes.',
    content: `El rendimiento es crucial para la experiencia del usuario. En este artículo, exploraremos técnicas avanzadas para optimizar aplicaciones web modernas.

## Code Splitting

El code splitting permite dividir tu aplicación en chunks más pequeños que se cargan bajo demanda:

\`\`\`jsx
import { lazy, Suspense } from 'react'

const LazyComponent = lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <LazyComponent />
    </Suspense>
  )
}
\`\`\`

## Optimización de Imágenes

Las imágenes suelen ser uno de los mayores factores en el tiempo de carga. Usa formatos modernos como WebP y implementa lazy loading.

## Caché y Service Workers

Implementar estrategias de caché efectivas puede reducir significativamente los tiempos de carga para usuarios recurrentes.`,
    author: 'David López',
    date: '2023-12-28',
    tag: 'Performance',
    readTime: '8 min'
  },
  {
    id: '5',
    title: 'Arquitectura de Componentes: Diseñando Sistemas Escalables',
    excerpt: 'Aprende a diseñar arquitecturas de componentes escalables y mantenibles que crezcan con tu aplicación sin convertirse en un caos.',
    content: `Una buena arquitectura de componentes es fundamental para el éxito a largo plazo de cualquier aplicación. En este artículo, exploraremos principios clave.

## Principios de Diseño

### Composición sobre Herencia

En lugar de crear componentes monolíticos, diseña componentes pequeños y reutilizables que se puedan combinar:

\`\`\`jsx
// Componente base reutilizable
const Card = ({ children, className }) => (
  <div className={\`card \${className}\`}>{children}</div>
)

// Componentes compuestos
const PostCard = ({ post }) => (
  <Card className="post-card">
    <CardHeader>{post.title}</CardHeader>
    <CardBody>{post.content}</CardBody>
    <CardFooter>{post.author}</CardFooter>
  </Card>
)
\`\`\`

## Organización de Carpetas

Una estructura de carpetas clara facilita el mantenimiento. Considera organizar por características en lugar de por tipo de archivo.

## Testing de Componentes

Los componentes bien diseñados son más fáciles de probar. Asegúrate de escribir tests que validen el comportamiento, no la implementación.`,
    author: 'Laura Sánchez',
    date: '2023-12-20',
    tag: 'Arquitectura',
    readTime: '6 min'
  },
  {
    id: '6',
    title: 'GraphQL vs REST: ¿Cuándo Usar Cada Uno?',
    excerpt: 'Una comparación detallada entre GraphQL y REST API, analizando ventajas, desventajas y casos de uso ideales para cada tecnología.',
    content: `La elección entre GraphQL y REST puede ser desafiante. En este artículo, analizaremos ambos enfoques para ayudarte a tomar la decisión correcta.

## REST API

REST es un estilo arquitectónico maduro y ampliamente adoptado:

**Ventajas:**
- Simplicidad y familiaridad
- Caché HTTP estándar
- Amplio soporte de herramientas

**Desventajas:**
- Over-fetching y under-fetching
- Múltiples requests para datos relacionados

## GraphQL

GraphQL es un lenguaje de consulta y un runtime para APIs:

**Ventajas:**
- Consultas precisas (solo los datos necesarios)
- Un solo endpoint
- Tipado fuerte

**Desventajas:**
- Curva de aprendizaje
- Caché más complejo
- Posibles problemas de rendimiento con consultas complejas

## Conclusión

La elección depende de tus necesidades específicas. REST es excelente para APIs simples, mientras que GraphQL brilla en aplicaciones complejas con múltiples clientes.`,
    author: 'Roberto Fernández',
    date: '2023-12-15',
    tag: 'API',
    readTime: '9 min'
  },
  {
    id: '7',
    title: 'Testing en React: Jest y React Testing Library',
    excerpt: 'Guía completa sobre cómo escribir tests efectivos para componentes React usando Jest y React Testing Library siguiendo las mejores prácticas.',
    content: `El testing es una parte esencial del desarrollo de software. En este artículo, aprenderás a escribir tests efectivos para aplicaciones React.

## Configuración Inicial

Primero, necesitas instalar las dependencias necesarias:

\`\`\`bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
\`\`\`

## Escribiendo Tests

Los tests deben enfocarse en el comportamiento del usuario, no en los detalles de implementación:

\`\`\`jsx
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'

test('calls onClick when button is clicked', () => {
  const handleClick = jest.fn()
  render(<Button onClick={handleClick} label="Click me" />)
  
  fireEvent.click(screen.getByText('Click me'))
  expect(handleClick).toHaveBeenCalledTimes(1)
})
\`\`\`

## Mejores Prácticas

- Prueba el comportamiento, no la implementación
- Usa queries accesibles (getByRole, getByLabelText)
- Mantén los tests simples y enfocados
- Evita probar detalles internos de React

## Conclusión

Un buen conjunto de tests aumenta la confianza en tu código y facilita el mantenimiento a largo plazo.`,
    author: 'Carmen Ruiz',
    date: '2023-12-10',
    tag: 'Testing',
    readTime: '7 min'
  },
  {
    id: '8',
    title: 'Accesibilidad Web: Construyendo Interfaces Inclusivas',
    excerpt: 'Aprende los principios fundamentales de accesibilidad web y cómo implementarlos en tus proyectos para crear experiencias inclusivas para todos los usuarios.',
    content: `La accesibilidad web no es opcional; es esencial. En este artículo, exploraremos cómo crear interfaces web accesibles e inclusivas.

## Principios WCAG

Las Pautas de Accesibilidad para el Contenido Web (WCAG) se basan en cuatro principios:

1. **Perceptible**: La información debe ser presentable de formas que los usuarios puedan percibir
2. **Operable**: Los componentes de la interfaz deben ser operables
3. **Comprensible**: La información y el funcionamiento de la interfaz deben ser comprensibles
4. **Robusto**: El contenido debe ser lo suficientemente robusto para ser interpretado por diversas tecnologías

## Implementación Práctica

\`\`\`jsx
// Ejemplo de componente accesible
<button 
  aria-label="Cerrar menú"
  onClick={handleClose}
  className="close-button"
>
  <span aria-hidden="true">×</span>
</button>
\`\`\`

## Herramientas de Validación

Usa herramientas como axe DevTools y Lighthouse para identificar y corregir problemas de accesibilidad.

## Conclusión

La accesibilidad beneficia a todos los usuarios y es una responsabilidad ética y legal en el desarrollo web moderno.`,
    author: 'Javier Torres',
    date: '2023-12-05',
    tag: 'Accesibilidad',
    readTime: '6 min'
  }
]



