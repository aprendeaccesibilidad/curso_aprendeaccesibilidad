# Formación Universitaria en Accesibilidad Digital — UdL

Sitio web estático para la edición 2027. Esta carpeta contiene los archivos necesarios para GitHub Pages.

## Publicación en GitHub Pages

1. Sube **el contenido de esta carpeta** a la raíz de tu repositorio, no una carpeta contenedora.
2. En el repositorio, entra en **Settings → Pages → Build and deployment** y selecciona **Deploy from a branch** → `main` → `/(root)`.
3. Comprueba las páginas, enlaces, menús y las versiones móvil y escritorio una vez publicada.

## Dominio y configuración

- `CNAME` contiene `aprendeaccesibilidad.udl.cat`, el dominio usado por esta web. **Consérvalo solo si vas a publicar GitHub Pages con ese dominio propio** y la configuración DNS está preparada. Si únicamente vas a probarla con la URL `usuario.github.io/repositorio/`, retira `CNAME` del repositorio de prueba.
- `robots.txt` y `sitemap.xml` están configurados para el dominio `aprendeaccesibilidad.udl.cat`. Adáptalos si usas otro dominio definitivo.
- El archivo `googleff0538d71253351d.html` permite mantener la verificación actual del dominio y no debe borrarse si se utiliza Search Console.
- La identidad UdL–Formació Contínua se carga desde su web oficial y tiene un archivo local alternativo cuando esa URL no está disponible.

## Recursos

- Portada: `index.html`.
- Especialista: `especialista-accesibilidad.html`.
- Microcredenciales: `modulo1-fundamentos.html` a `modulo5-documentos.html` y `ia-accesibilidad.html`.
- Declaración de accesibilidad: `declaracion-accesibilidad.html`.
- Archivos CSS y JavaScript: los utilizados por esas páginas.
- Imágenes y fotografías en `assets/`: únicamente las referenciadas por el sitio o por sus metadatos sociales.

**Antes de hacer pública la nueva edición:** confirma las condiciones académicas, fechas, matrícula y comunicación de la prueba de conocimientos. Completa las pruebas funcionales y de accesibilidad en el dominio final.
