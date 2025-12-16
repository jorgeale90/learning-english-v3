# 🚀 Guía Rápida de Inicio

## Iniciar el Proyecto

```bash
# Desde la carpeta react-app
npm run dev
```

**URL:** http://localhost:5173/

## Características Principales

### 🌐 Cambio de Idioma
- Haz clic en el botón **🇺🇸 EN** o **🇪🇸 ES** en el navbar
- Todo el contenido cambia instantáneamente

### 📚 Glosario Cultural
1. Navega a la sección "Glossary/Glosario"
2. Usa la **barra de búsqueda** para encontrar términos
3. **Filtra por categoría** (Idioms, Slang, Customs, etc.)
4. **Haz clic en una tarjeta** para ver detalles completos

### 🎯 Ejercicios
1. Desplázate a la sección "Exercises/Ejercicios"
2. Explora los 4 tipos de ejercicios disponibles
3. Haz clic en "Start Exercise" para comenzar

## Términos Disponibles

1. **Break the ice** - Romper el hielo
2. **Piece of cake** - Pan comido
3. **Cool** - Genial
4. **Thumbs up** - Pulgar arriba
5. **Small talk** - Charla trivial
6. **Sarcasm** - Sarcasmo
7. **ASAP** - Lo antes posible
8. **Ghosting** - Desaparecer

## Agregar Más Términos

Edita: `src/i18n/en.json` y `src/i18n/es.json`

```json
"glossary": {
  "terms": {
    "nuevoTermino": {
      "term": "My New Term",
      "category": "idioms",
      "meaning": "What it means",
      "example": "Example sentence",
      "culturalContext": "Cultural background",
      "commonMistake": "What people get wrong"
    }
  }
}
```

## Build para Producción

```bash
npm run build
```

Esto crea una carpeta `dist/` lista para deployment.

## Estructura de Archivos Principales

```
src/
├── components/
│   ├── Navbar.jsx          - Navegación
│   ├── Glossary.jsx        - Glosario principal
│   ├── Exercises.jsx       - Ejercicios
│   └── LanguageSwitcher.jsx - Cambio de idioma
├── i18n/
│   ├── en.json             - Traducciones inglés
│   └── es.json             - Traducciones español
└── App.jsx                 - App principal
```

## Solución de Problemas

### El servidor no inicia
```bash
npm install
npm run dev
```

### Los cambios no se reflejan
- Guarda el archivo
- El Hot Reload es automático
- Si no funciona, reinicia el servidor (Ctrl+C, luego npm run dev)

### Error de Tailwind
```bash
npm install tailwindcss postcss autoprefixer
```

## Comandos Útiles

```bash
npm run dev      # Desarrollo
npm run build    # Build producción
npm run preview  # Vista previa del build
npm run lint     # Verificar código
```

## 🎨 Personalización Rápida

### Cambiar colores principales
`tailwind.config.js`:
```javascript
colors: {
  'cream': '#TU_COLOR',
  'darken': '#TU_COLOR',
}
```

### Agregar nueva sección
1. Crea componente en `src/components/NombreSeccion.jsx`
2. Importa en `src/App.jsx`
3. Agrega: `<NombreSeccion />`
4. Agrega traducciones en JSON files

## 📱 Testing Responsive

- Presiona F12 en el navegador
- Activa el modo responsive
- Prueba diferentes tamaños:
  - iPhone: 375px
  - iPad: 768px
  - Desktop: 1920px

---

**¡Listo para comenzar!** 🎉
