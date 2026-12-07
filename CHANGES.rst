Changelog
=========


1.71 (unreleased)
-----------------

- Nothing changed yet.


1.70 (2026-12-07)
-----------------

* [FIX] Dependabot: websocket-driver 0.7.5 → 0.8.3 (alertas #95-#100) [Iago López]

1.69 (2026-12-04)
-----------------

* [UPD] Imagenes con el nuevo color corportativo [Iago López]
* [FIX] Accesibilidad: botón de pausa del carrusel múltiple con caja y borde azul UPC, fuera de las imágenes [Iago López]
* [FIX] Accesibilidad: separación entre portlets de banners por clase en vez de #baners (id ya no fijo) [Iago López]
* [FIX] Accesibilidad (WCAG 2.2 AA): foco visible, contraste y comportamiento de teclado [Iago López]
  - Nuevo _focus.scss: contorno de foco visible en enlaces, botones y campos; scroll-margin bajo la cabecera fija; bordes de campos más oscuros.
  - Selector de idioma como disclosure (Intro/Espai/Escape) y menú móvil con nombre correcto.
  - Carrusel: botón de pausa con nombre alterno, se para con el foco dentro y respeta prefers-reduced-motion.
  - Copiar enlace como botón real con aviso «Copiat!» en región viva.
  - Vídeo y slider de logos: controles de pausa y reduced-motion; título sobre «Fons obscur» con contraste.
  - Ajustes visuales tras los cambios de encabezados (listados, agenda, esdeveniments, destacats) y contraste en calendario y netejar metadades.
  - Recompilados CSS y JS.
* [UPD] Use new UPC color in netejar metadades view [Clàudia Andreu]
* [ADD] Netejar metadades view styles and JS moved from genweb6.core template [Clàudia Andreu]
* [UPD] Cambir color UPC [Iago López]
* [FIX] Vista de álbum: el margen del botón no depende de que el titular sea h5 [Iago López]

1.68 (2026-11-18)
-----------------

* [UPD] Coloq.ia: JS del panel de control con el nuevo campo de grupos [Iago López]

1.67 (2026-11-16)
-----------------

* [FIX] gw-manage-portlets.min.js: usar la URL absoluta del contexto [Iago López]
  Regenerado desde genweb6.core (gw-manage-portlets.js): @@set-portlethomemanager-span se llama con data-context-url en vez de una URL relativa con el id, que con Plone 6.0.15 daba 404.
* [ADD] Coloq.ia: estilos, imagen y JS del panel de control [Iago López]
  Estilos del widget Coloq.ia movidos de _genweb.scss a scss/viewlets/_coloqia.scss. Botón flotante del modo pestaña nueva (80x80, right 10px / bottom 65px) con animación de aparición. Regla en rules.xml para situar #gw-coloqia fuera del footer y debajo. coloqia.min.js para mostrar/ocultar campos del panel.

1.66 (2026-11-02)
-----------------

* Merge remote-tracking branch 'origin/plone_6_0_15' [pmarinas]
* Merge remote-tracking branch 'origin/develop' [pmarinas]
* [FIX] Carousel: respect disable auto proportions in col-md-4 portlets [Clàudia Andreu]

1.65 (2026-10-21)
-----------------

* Merge branch 'develop' [Clàudia Andreu]
* [FIX] Vulnerabilidades security/dependabot [Iago López]
*  [Iago López]
* - Elimina devDependencies no usadas (postcss, postcss-cli, autoprefixer, [Iago López]
* stylelint-config-twbs-bootstrap, nodemon, npm-run-all, sass, [Iago López]
* clean-css-cli, grunt-contrib-jshint, grunt-contrib-less) [Iago López]
* - Actualiza grunt a 1.6.3 y grunt-contrib-compass a 1.1.1 [Iago López]
* (resuelve conflicto de peer dependencies en npm ci) [Iago López]
* - Actualiza overrides de dependencias transitivas vulnerables [Iago López]
* - Regenera package-lock.json [Iago López]

1.64 (2026-10-21)
-----------------

* [UPD] Upgrade boostrap icons a la última versión [Iago López]

1.63 (2026-07-15)
-----------------

* [UPD] Improve tabular view table layout on desktop and mobile. [Clàudia Andreu]
*  [Clàudia Andreu]
* Allow text wrapping in collection tables, balance title/description widths, and keep horizontal scroll on small screens with a more readable description column. [Clàudia Andreu]
* [FIX] Improve grid events portlet card layout and date circle styling [Clàudia Andreu]
*  [Clàudia Andreu]
* Fix disproportionate circle margins, hover arrow clipping, equal-height cards [Clàudia Andreu]
* with consistent title zones, and long-title overflow in Parrilla d'Agenda. [Clàudia Andreu]
* [FIX] Apply nav submenu accessibility helpers to mobile menu [Clàudia Andreu]
*  [Clàudia Andreu]
* Extend opener label keyboard support to mobile nav and stop overwriting server-provided aria-label text. [Clàudia Andreu]
* [FIX] Add li children to livesearch results ul in searchBox [Clàudia Andreu]

1.62 (2026-06-23)
-----------------

* Merge remote-tracking branch 'origin/develop' [Iago López]
* [ADD] Nueva plantilla - Baner blanco [Iago López]

1.61 (2026-06-16)
-----------------

* [UPD] neteja metadades styles [Clàudia Andreu]

1.60 (2026-04-21)
-----------------

* [UPD] Cambio estilo carousel multiple object fit de cover a contain [Iago López]

1.59 (2026-03-02)
-----------------

* [FIX] En nuevas versiones de chrome scroll-margin-top interactua mal con el tinymce, lo hemos mejorado [Iago López]
* Solucionar lint y coverage  Run failed: Buildout and QA [pmarinas]
* Solucionar buildout Run failed: Buildout and QA [pmarinas]

1.58 (2026-02-11)
-----------------

* Merge remote-tracking branch 'origin/develop' [pmarinas]
* [UPD] Mejora estilos acordion y img-right / img-left [Iago López]
* [FIX] Vulnaribilidades security/dependabot [Iago López]

1.57 (2026-02-06)
-----------------

* [FIX] security/dependabot [Iago López]

1.56 (2026-02-05)
-----------------

* [ADD] skip to content button [Clàudia Andreu]

1.55 (2026-02-03)
-----------------

* [FIX] menu accessiblity problems [Clàudia Andreu]
* [UPD] Estilo vista albul [Iago López]

1.54 (2026-01-27)
-----------------

* [FIX] Cambiar classes de portlets (img, txt) para evitar conflictos [Iago López]

1.53 (2026-01-26)
-----------------

* Merge remote-tracking branch 'origin/develop' [Clàudia Andreu]

1.52 (2026-01-26)
-----------------



1.51 (2025-11-14)
-----------------

* [FIX] Add .DS_Store a gitignore [Pilar Marinas]
* [UPD] folder_contents - no mostrar previsualizacion de no imagenes al subir fichero [Iago López]

1.50 (2025-09-15)
-----------------

* [UPD] description text size [Clàudia Andreu]

1.49 (2025-09-10)
-----------------

* Merge remote-tracking branch 'origin/master' into develop [Iago López]
* [UPD] Metadades styles, and improve file handling [Clàudia Andreu]

1.48 (2025-09-04)
-----------------

* Merge remote-tracking branch 'origin/master' into develop [Iago López]
* [UPD] Metadades styles, and improve file handling [Clàudia Andreu]

1.47 (2025-09-04)
-----------------

* [ADD] styles fot Neteja Metadades [Clàudia Andreu]
* [UPD] Estilo viewlet social [Iago]

1.46 (2025-06-03)
-----------------

* Merge remote-tracking branch 'origin/develop' [Pilar Marinas]
* [UPD] dataTables.min.js select2.min.js - Cambiar async por defer [«Iago]

1.45 (2025-05-20)
-----------------



1.44 (2025-05-20)
-----------------

* [FIX] carousel links accessibility [Clàudia Andreu]
* [FIX] carousel accessibility for smaller devices [Clàudia Andreu]
* [ADD] Estilo documentación barra herramientas, quitarle el icono de pestaña nueva [Iago López]

1.43 (2025-04-09)
-----------------

* [ADD] new carousel with links [Clàudia Andreu]

1.42 (2025-03-07)
-----------------

* [ADD] new tiny format for headers [Clàudia Andreu]
* [UPD] styles for header-controlpanel [Clàudia Andreu]

1.41 (2025-02-18)
-----------------

* [FIX] modifications in caixa accedeix template [Clàudia Andreu]
* [ADD] tiny templates youtube & zonavideo [Clàudia Andreu]

1.40 (2025-02-11)
-----------------

* [FIX] caixa-accedeix [Iago López]

1.39 (2025-02-10)
-----------------

* Merge remote-tracking branch 'origin/develop' [Pilar Marinas]
* [UPD] caixa-accedeix links and title [Clàudia Andreu]
* [FIX] No se veian bien los estilos en contenidos existentes sin contorno [Iago López]

1.38 (2025-02-03)
-----------------

* Merge remote-tracking branch 'origin/develop' [Pilar Marinas]
* [UPD] gtag function analytics [Clàudia Andreu]
* Update caixa-accedeix.html [Iago López Fernández]
* [UPD] links in caixa-accedeix template to use Genweb resources [Clàudia Andreu]
* [UPD] Actualizar fontawesome a 6.7.2 pro [Iago López]

1.37 (2024-12-10)
-----------------

* [UPD] scroll-margin-top [Iago López]
* [UPD] Mejora de estilos en la subida ficheros de forma masiva [Iago López]
* [UPD] Mejora plantillas cto-imatge-dreta cto-imatge-esquerra [Iago López]
* [UPD] Mejora estilos vista album [Iago López]

1.36 (2024-10-08)
-----------------

* [UPD] Mejora de estilos en la subida ficheros de forma masiva [Iago López]

1.35 (2024-07-30)
-----------------

* [UPD] Grunt [Iago López]

1.34 (2024-07-30)
-----------------

* [UPD] Estilos portlet esdeveniments - aumentar width de la caja de la fecha [Iago López]

1.33 (2024-07-17)
-----------------

* [UPD] Quitar subrayado indices GW [Iago López]

1.32 (2024-06-19)
-----------------

* Improve carousel visualization on smaller devices [ruben.padilla.mateu]
* Added template for access box - Esports' box [ruben.padilla.mateu]

1.31 (2024-05-07)
-----------------

* [UPD] break-word [Iago López]

1.30 (2024-05-07)
-----------------

* [ADD] Estilos relateditems [Iago López]

1.29 (2024-04-29)
-----------------

* [UPD] Estilos antiguos [Iago López]

1.28 (2024-04-24)
-----------------

* [UPD] Estilos [Iago López]

1.27 (2024-04-23)
-----------------

* [UPD] Que no sobresalgan los textos largos del portlet de navegacion [Iago López]
* [UPD] EStilos [Iago López]
* [UPD] Estilos portlet nex_existing_content [Iago López]

1.26 (2024-04-18)
-----------------

* [UPD] Estilos antiguos [Iago López]

1.25 (2024-04-08)
-----------------

* [FIX] Cabecera half con título negro [Iago López]
* [FIX] Estilos banners [Iago López]

1.24 (2024-04-03)
-----------------

* [ADD] Añadir plantilla Composición - Columnas de fichas con imágenes enlazables [Iago López]

1.23 (2024-04-02)
-----------------

* [UPD] Estilos socialtools [Iago López]
* [UPD] Cambios cabecera [Iago López]

1.22 (2024-04-02)
-----------------

* [ADD] Añadir nuevas plantillas - Baners de colores [Iago López]
* [UPD] Nuevos estilos de cabecera [Iago López]
* [ADD] Esconder editor XML del easyform [Iago López]

1.21 (2024-03-20)
-----------------

* [UPD] Separación enttre banners [Iago López]

1.20 (2024-03-13)
-----------------

* [UPD] Hacer generico el JS del carousel pause [Iago López]
* [UPD] Estilos newsImageContainer [Iago López]
* [UPD] Estilos portlet esdeveniments [Iago López]

1.19 (2024-03-07)
-----------------

* [ADD] Estilos prefs_keywords_view [Iago López]

1.18 (2024-03-07)
-----------------

* [UPD] EStilo tile destacat principal [Iago López]
* [ADD] Estilos search subjects [Iago López]
* [ADD] Quitar vista mosaic en noticias y eventos [Iago López]
* [ADD] Nuevas variables de colores [Iago López]
* [FIX] Bootstrap style [Iago López]
* [UPD] Mejora vista tabular [Iago López]
* [UPD] Estilos leadimage [Iago López]
* [UPD] Estilos + JS Carousel pause [Iago López]

1.17 (2024-02-20)
-----------------

* [UPD] Estilos tiles [Iago López]

1.16 (2024-02-19)
-----------------

* [UPD] Half hero responsive [Iago López]
* Quitar tiles de plone del .mosaic-menu-insert [Pilar Marinas]
* [UPD] Quitar subrayado enlaces de las tablas y listados [Iago López]

1.15 (2024-02-07)
-----------------

* [UPD] Estilos portlet navefacion [Iago López]

1.14 (2024-02-05)
-----------------

* Estilos enlace pestaña neuva [Iago López]

1.13 (2024-01-31)
-----------------

* [ADD] Estilos responsive editbar [Iago López]
* [ADD] Styles input readonly [Iago López]
* [ADD] Styles input readonly [Iago López]
* [UPD] Estilos photoAlbumEntry [Iago López]
* [UPD] Añadir break-word en a [Iago López]
* [ADD] Estilos contenidos interactivos cuando se enlazan en contenidos existentes, no mostrar mensaje de info ni botton de copiar html [Iago López]
* [UPD] Capitalize review_state in folder_contents [Iago López]
* [UPD] Capitalize review_state in folder_contents [Iago López]
* [UPD] Colores workflows [Iago López]
* [FIX] --gw-state-restricted-to-managers-hover [Iago López]
* [UPD] Estilos grid agenda [Iago López]
* [ADD] Estilos portlet agenda [Iago López]
* [ADD] Style accordion [Iago López]

1.12 (2024-01-09)
-----------------

* Esconder enlace de search_rss [Iago López]
* Traducciones tinymce [Iago López]

1.11 (2023-12-14)
-----------------

* Estilo vistas events_listing [Iago López]

1.10 (2023-12-05)
-----------------

* [FIX] Solve URL [Iago López]

1.9 (2023-11-30)
----------------

* [FIX] Solve URL [Iago López]
* [UPD] View news_listing [Iago López]
* [FIX] Estilos responsive_utilities [Iago López]

1.8 (2023-11-23)
----------------

* [UPD] CSS Cabecera no marcaba bien si estabas en Inici con vista mosaic [Iago López]

1.7 (2023-11-20)
----------------

* [FIX] Quitar portlets derecha [Iago López]
* [UPD] Bootstrap v5.3.0 to v5.3.2 [Iago López]
* [FIX] Estilos Composició - 2 columnes Llistat icones [Iago López]

1.6 (2023-11-13)
----------------

* Tamaño fuente de letra [Iago López]
* Estilos mejora cabecera [Iago López]
* Más espacio para el menu superior [Iago López]

1.5 (2023-10-27)
----------------

* Plantilla nueva [Iago López]
* Estilos plantilla icones lletres [Iago López]

1.4 (2023-10-19)
----------------

* Estilo portlet nuevo contenido existente [Iago López]

1.3 (2023-10-19)
----------------

* Estilos template <Imatge amb text superposat fosc + clar> picture [Iago López]
* Estilos banner picture [Iago López]

1.2 (2023-09-21)
----------------

* Estilo tile eventos [Iago López]
* bootstrap-icons.scss [Iago López]
* Fix grunt issues [Ruben Padilla Mateu]

1.1 (2023-09-14)
----------------

* Bootstrap Icons v1.11.0 [Iago López]

1.0 (2023-09-12)
----------------

- Initial release.
  []
