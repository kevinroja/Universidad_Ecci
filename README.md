# Moda ECCI — Bitácora de color

Sitio web informativo desarrollado como actividad académica para el evento **Moda ECCI**
(Centro de Manufactura en Textil y Cuero — SENA, programa ADSO).

## Contenido

La página documenta la conferencia de **Sara Viloria** sobre teoría del color, semiología
y Pantone, y la relaciona con competencias de desarrollo FrontEnd (HTML5, CSS3, JavaScript
y Bootstrap).

## Estructura de carpetas

```
moda-ecci/
├── index.html              → Página de inicio
├── experiencia.html         → "Mi experiencia en Moda ECCI" + galería
├── glossary.html            → Glosario técnico bilingüe (16 términos)
├── sostenibilidad.html      → Reflexión sobre economía circular
├── css/
│   └── styles.css           → Hoja de estilos principal
├── js/
│   └── script.js             → Interactividad (idioma, rueda de color,
│                                carrusel, acordeón, modal)
└── img/
    ├── charla/               → Material visual de la conferencia
    │                             (imágenes generadas/mejoradas con IA Nanobanana)
    └── galeria/               → Carpeta reservada para fotografías propias
                                  del evento (mínimo 10 fotos o 2 videos)
```

## Componentes Bootstrap utilizados

- Navbar (navegación responsive)
- Grid system (`row` / `col-md-*`)
- Cards / fichas de pigmento (estilo propio basado en cards)
- Carousel (momentos de la charla)
- Accordion (`<details>` estilizados — glosario)
- Buttons
- Modal (Bootstrap modal de "compromiso" + modal de créditos)
- Alerts (principios de economía circular)

## Autores

- Kevin Andrés Rojas Fierro — Desarrollo y diseño
- Jhon Fredy Aguilera Bejarano — Contenido y redacción
- Henry Alejandro Forero López — Investigación y revisión

## Aviso sobre imágenes

Algunas imágenes de la galería fueron mejoradas o generadas con inteligencia artificial
(Nanobanana) con fines ilustrativos para esta actividad académica. El aviso correspondiente
se muestra en la página "Mi experiencia".

## Pendiente antes de publicar

- Agregar fotografías propias del evento en `img/galeria/` (mínimo 10 fotos o 2 videos),
  según lo solicita el taller.
- Publicar el repositorio en GitHub y activar GitHub Pages.
