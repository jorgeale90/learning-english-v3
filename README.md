# English Cultural Communication Learning Platform

Una plataforma web educativa desarrollada en React para estudiantes de inglés que quieren entender elementos coloquiales y culturales que pueden causar errores de comunicación y traducción.

## 🌟 Características

- **Multilenguaje**: Soporte completo para español e inglés con cambio dinámico de idioma
- **Glosario Cultural**: Colección completa de términos, expresiones idiomáticas, jerga, costumbres y gestos culturales
- **Ejercicios Interactivos**: Práctica con escenarios del mundo real
- **Diseño Responsivo**: Optimizado para todos los dispositivos (móvil, tablet, desktop)
- **Animaciones**: Efectos visuales suaves con AOS (Animate On Scroll)
- **Interfaz Moderna**: Construida con Tailwind CSS

## 📚 Contenido del Glosario

El glosario incluye diferentes categorías de elementos culturales:

1. **Modismos y Expresiones** (Idioms)
   - Break the ice
   - Piece of cake
   - Y más...

2. **Jerga y Coloquial** (Slang)
   - Cool
   - Ghosting
   - Y más...

3. **Costumbres Culturales** (Customs)
   - Small talk
   - Y más...

4. **Gestos y Lenguaje Corporal** (Gestures)
   - Thumbs up
   - Y más...

5. **Humor y Sarcasmo**
6. **Niveles de Formalidad**

Cada término incluye:
- Significado
- Ejemplo de uso
- Contexto cultural
- Errores comunes a evitar

## 🎯 Ejercicios

La plataforma ofrece diferentes tipos de ejercicios:

- **Juego de Emparejamiento**: Relaciona modismos con sus significados
- **Escenarios Culturales**: Navega situaciones del mundo real
- **Desafío de Traducción**: Traduce considerando matices culturales
- **Quiz de Contexto**: Identifica contextos apropiados

## 🚀 Tecnologías Utilizadas

- **React 18**: Framework de JavaScript
- **Vite**: Build tool y desarrollo rápido
- **Tailwind CSS**: Framework de CSS utility-first
- **i18next**: Internacionalización (multilenguaje)
- **AOS**: Animaciones en scroll
- **React Router DOM**: Navegación (preparado para futuras rutas)

## 📦 Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd react-app

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de la build
npm run preview
```

## 🌐 Uso

1. **Cambio de Idioma**: Haz clic en el botón de idioma (🇺🇸 EN / 🇪🇸 ES) en el navbar
2. **Explorar Glosario**: Navega a la sección de glosario y filtra por categoría
3. **Buscar Términos**: Usa la barra de búsqueda para encontrar términos específicos
4. **Ver Detalles**: Haz clic en cualquier tarjeta de término para ver información completa
5. **Ejercicios**: Accede a los ejercicios desde la sección dedicada

## 📁 Estructura del Proyecto

```
react-app/
├── public/
│   └── img/              # Imágenes y assets
├── src/
│   ├── components/       # Componentes de React
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── Glossary.jsx
│   │   ├── Exercises.jsx
│   │   ├── Footer.jsx
│   │   └── LanguageSwitcher.jsx
│   ├── i18n/            # Configuración de traducciones
│   │   ├── config.js
│   │   ├── en.json      # Traducciones en inglés
│   │   └── es.json      # Traducciones en español
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── tailwind.config.js   # Configuración de Tailwind
├── vite.config.js       # Configuración de Vite
└── package.json
```

## 🎨 Personalización

### Agregar Nuevos Términos al Glosario

Edita los archivos `src/i18n/en.json` y `src/i18n/es.json`:

```json
"glossary": {
  "terms": {
    "nuevoTermino": {
      "term": "Nuevo Término",
      "category": "idioms",
      "meaning": "Significado del término",
      "example": "Ejemplo de uso",
      "culturalContext": "Contexto cultural",
      "commonMistake": "Error común"
    }
  }
}
```

### Modificar Colores

Edita `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'cream': '#FFF2E1',
      'darken': '#2F327D',
      // Agrega más colores aquí
    }
  }
}
```

## 🌍 Agregar Nuevos Idiomas

1. Crea un nuevo archivo JSON en `src/i18n/` (ej: `fr.json`)
2. Copia la estructura de `en.json` o `es.json`
3. Traduce todos los textos
4. Importa y registra en `src/i18n/config.js`:

```javascript
import fr from './fr.json';

i18n.init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    fr: { translation: fr }
  },
  // ...
});
```

## 📱 Características Responsivas

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Menú Hamburguesa**: Para dispositivos móviles
- **Grid Adaptativo**: Las tarjetas se ajustan automáticamente

## 🔧 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construir para producción
npm run preview  # Vista previa de la build
npm run lint     # Ejecutar ESLint
```

## 🚀 Deployment

Para desplegar en producción:

```bash
npm run build
```

Esto genera una carpeta `dist/` que puede ser desplegada en:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting
- Cualquier servidor web estático

## 📝 Notas de Desarrollo

- Los archivos de traducción usan formato JSON
- Las animaciones se inicializan automáticamente con AOS
- El smooth scroll está configurado para todos los enlaces internos
- Los iconos SVG están inline para mejor rendimiento

## 🤝 Contribuir

Para agregar más términos al glosario o mejorar ejercicios:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Agrega tus cambios
4. Realiza un pull request

## 📄 Licencia

Este proyecto es educativo y está disponible para uso personal y comercial.

## 👥 Créditos

- Diseño base inspirado en Skilline Landing Page
- Desarrollado con React y Tailwind CSS
- Iconos y SVGs propios

## 🐛 Reportar Problemas

Si encuentras algún bug o tienes sugerencias, por favor abre un issue en el repositorio.

## 📧 Contacto

Para preguntas o soporte, contacta al equipo de desarrollo.

---

**¡Disfruta aprendiendo inglés con contexto cultural!** 🎓🌍
