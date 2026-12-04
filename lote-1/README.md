# Portafolio · Edwar Hernández

Sitio de una sola página para Edwar Hernández, diseñador gráfico y publicista en Cali.
Es HTML, CSS y JavaScript sin dependencias ni compilación: se sube tal cual a GitHub Pages.

## Estructura

```
index.html          la página
favicon.svg         ícono de la pestaña
css/estilos.css     estilos de la página
css/casos.css       visor de proyectos y ventana del manual
js/casos.js         lista de proyectos (CASOS), visor, formulario y ventana del manual
js/main.js          intro, muro de proyectos, filtros, cintas y animaciones
img/                portadas, fotos, ícono e imagen para compartir
img/casos/<id>/     láminas de cada proyecto (01.jpg, 02.jpg…), en el orden de Behance
.nojekyll           le dice a GitHub Pages que no procese el sitio
```

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `portafolio`) y sube **el contenido** de esta carpeta, con `index.html` en la raíz.
2. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`. Guarda.
3. En uno o dos minutos el sitio queda en `https://<usuario>.github.io/portafolio/`.

Desde la terminal, dentro de esta carpeta:

```bash
git init && git add . && git commit -m "Portafolio Edwar Hernández"
git branch -M main
git remote add origin https://github.com/<usuario>/portafolio.git
git push -u origin main
```

Cuando tengas la dirección final, cambia en `index.html` la línea `og:image` por la dirección completa
(`https://<usuario>.github.io/portafolio/img/compartir.jpg`) para que WhatsApp y LinkedIn muestren la imagen al compartir el enlace.

## Cambiar contenido

- **Agregar un proyecto:** crea `img/casos/<id>/` con sus láminas `01.jpg`, `02.jpg`…, pon la portada en `img/<id>.jpg` (808 × 632)
  y añade el proyecto en `js/casos.js` (`id`, título, cliente, año, número de láminas `n`, filtro `f`: `manual`, `social` o `redes`).
  En `js/main.js`, el objeto `LAM` dice qué lámina interior sale en el muro.
- **Formulario:** al enviarlo abre WhatsApp con el pedido escrito. El número está en `js/casos.js` (`573216301459`).
- **Textos:** todos están en `index.html`.

## Probar en local

Las imágenes necesitan un servidor (abrir el archivo con doble clic funciona en Chrome, pero no en todos los navegadores):

```bash
python3 -m http.server 8000
```

y abre http://localhost:8000
