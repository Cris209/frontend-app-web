# Tech Blog - Blog de Tecnología y Desarrollo Web

## 📋 Descripción del Proyecto

**Tech Blog** es una aplicación web moderna desarrollada como Single Page Application (SPA) utilizando Next.js y Tailwind CSS. El proyecto presenta un diseño minimalista, limpio y centrado en la lectura, perfecto para compartir contenido sobre desarrollo web y tecnologías modernas.

### Características Principales

- ✨ **Diseño Moderno y Minimalista**: Interfaz limpia y profesional optimizada para la lectura
- 📱 **Completamente Responsive**: Funciona perfectamente en dispositivos móviles (375px+) y desktop (1024px+)
- 🎨 **UI/UX de Alta Calidad**: Paleta de colores tecnológica (azules y púrpuras) con excelente contraste
- ⚡ **Alto Rendimiento**: Optimizado con Next.js 14 y mejores prácticas de rendimiento
- 🔍 **Navegación Fluida**: Sistema de routing avanzado con Next.js App Router

## 🎯 Tema del Proyecto

**Blog de Tecnología y Desarrollo Web** - Un espacio dedicado a compartir conocimientos sobre:
- Frameworks modernos (Next.js, React, TypeScript)
- Mejores prácticas de desarrollo
- Arquitectura de software
- UI/UX Design
- Optimización de rendimiento
- Y mucho más...

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Arquitectura**: Componentes modulares y reutilizables

## 📁 Estructura del Proyecto

```
frontend-proyect/
├── app/
│   ├── about/              # Página "Sobre Mí"
│   │   └── page.tsx
│   ├── post/
│   │   └── [id]/           # Página de detalle de artículo (dinámica)
│   │       └── page.tsx
│   ├── globals.css         # Estilos globales con Tailwind
│   ├── layout.tsx          # Layout principal con Navbar y Footer
│   ├── page.tsx            # Página principal (Home)
│   └── not-found.tsx       # Página 404
├── components/
│   ├── Footer.tsx          # Componente Footer
│   ├── Navbar.tsx          # Componente Navbar
│   └── PostCard.tsx        # Tarjeta de artículo reutilizable
├── data/
│   └── posts.ts            # Datos dummy de los posts
├── public/                 # Archivos estáticos (si los hay)
├── next.config.js          # Configuración de Next.js
├── tailwind.config.js      # Configuración de Tailwind CSS
├── tsconfig.json           # Configuración de TypeScript
├── package.json            # Dependencias del proyecto
└── README.md               # Este archivo
```

## 🚀 Instalación y Ejecución

### Prerrequisitos

Asegúrate de tener instalado:
- **Node.js** (versión 18.0 o superior)
- **npm** o **yarn** (gestor de paquetes)

### Pasos de Instalación

1. **Instalar las dependencias**

   ```bash
   npm install
   ```

   O si prefieres usar yarn:

   ```bash
   yarn install
   ```

2. **Ejecutar el servidor de desarrollo**

   ```bash
   npm run dev
   ```

   O con yarn:

   ```bash
   yarn dev
   ```

3. **Abrir en el navegador**

   Una vez que el servidor esté corriendo, abre tu navegador y visita:

   ```
   http://localhost:3000
   ```

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción (después de `build`)
- `npm run lint` - Ejecuta el linter de Next.js

## 📄 Páginas de la Aplicación

### 1. **Página Principal (Home)**
- **Ruta**: `/`
- **Descripción**: Muestra una lista de 8 artículos destacados en formato de tarjetas
- **Características**:
  - Hero section con título y descripción
  - Grid responsive de artículos (3 columnas en desktop, 1 en móvil)
  - Tarjetas con efecto hover
  - Información de cada post (título, resumen, tag, autor, fecha)

### 2. **Página de Detalle de Artículo**
- **Ruta**: `/post/[id]`
- **Descripción**: Muestra el contenido completo de un artículo individual
- **Características**:
  - Header con gradiente y metadatos del artículo
  - Contenido formateado con soporte para código
  - Sección de artículos relacionados
  - Botón de navegación para volver al inicio

### 3. **Página Sobre Mí**
- **Ruta**: `/about`
- **Descripción**: Información sobre el autor del blog
- **Características**:
  - Biografía y experiencia
  - Intereses y tecnologías
  - Enlaces a redes sociales
  - Diseño centrado y profesional

## 🎨 Diseño y Estilo

### Paleta de Colores

- **Primario**: Azules (#0ea5e9, #0284c7, etc.)
- **Acento**: Púrpuras (#a855f7, #9333ea, etc.)
- **Fondo**: Gris claro (#f9fafb)
- **Texto**: Gris oscuro (#111827)

### Tipografía

- **Títulos**: Georgia (serif) - Para un look más editorial
- **Cuerpo**: Inter (sans-serif) - Para máxima legibilidad

### Responsive Design

- **Móvil**: 375px+ (diseño apilado)
- **Tablet**: 768px+ (2 columnas)
- **Desktop**: 1024px+ (3 columnas)

## 🧩 Componentes Principales

### Navbar
- Navegación sticky en la parte superior
- Menú hamburguesa para móvil
- Logo y enlaces a las páginas principales

### Footer
- Información del blog
- Enlaces rápidos
- Redes sociales
- Copyright

### PostCard
- Tarjeta reutilizable para mostrar artículos
- Efecto hover con elevación
- Información completa del post
- Enlace al detalle del artículo

## 📝 Datos Dummy

Los artículos están almacenados en `data/posts.ts` como datos estáticos. Incluyen:
- 8 artículos completos sobre diferentes temas
- Contenido formateado con markdown básico
- Metadatos completos (autor, fecha, tag, tiempo de lectura)

## 🔧 Personalización

### Modificar Colores

Edita `tailwind.config.js` para cambiar la paleta de colores:

```javascript
colors: {
  primary: {
    // Tus colores personalizados
  }
}
```

### Agregar Más Posts

Edita `data/posts.ts` y agrega nuevos objetos al array `posts`:

```typescript
{
  id: '9',
  title: 'Tu Título',
  excerpt: 'Tu resumen...',
  content: 'Tu contenido...',
  author: 'Tu Nombre',
  date: '2024-01-20',
  tag: 'Tu Tag',
  readTime: '5 min'
}
```

## 📱 Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Dispositivos móviles (iOS y Android)

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Vercel detectará automáticamente Next.js
3. El despliegue se realizará automáticamente

### Otros Servicios

El proyecto puede desplegarse en cualquier servicio que soporte Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📚 Recursos y Referencias

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 👨‍💻 Autor

**Cristian Ruiz**
- Desarrollador Full Stack
- Apasionado por crear experiencias web excepcionales

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**¡Gracias por visitar Tech Blog!** 🚀

