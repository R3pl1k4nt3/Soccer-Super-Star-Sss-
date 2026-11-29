## Informe de usabilidad en móvil

8 móviles · 3 partidos en directo por móvil. Informe completo con capturas: https://r3pl1k4nt3.github.io/Soccer-Super-Star-Sss-/auditoria/ (también en **Artifacts → informe-movil**).

**Lighthouse móvil:** rendimiento 58 · accesibilidad 98 · buenas prácticas 96 · SEO 100

| Móvil | Pantallas | Alta / media / baja | Errores | Saltos | Pintado p95 |
|---|---|---|---|---|---|
| iPhone SE (pantalla pequeña) | 67 | 0 / 1 / 10 | 0 | 0 | 13 ms |
| iPhone 13 | 67 | 0 / 1 / 10 | 0 | 0 | 16 ms |
| iPhone 13 en horizontal | 69 | 2 / 7 / 10 | 0 | 0 | 18 ms |
| Samsung Galaxy S8 (Android estrecho) | 67 | 0 / 1 / 11 | 0 | 0 | 8 ms |
| Google Pixel 7 | 67 | 0 / 1 / 10 | 0 | 0 | 7 ms |
| Google Pixel 7 en horizontal | 68 | 0 / 4 / 11 | 0 | 0 | 7 ms |
| Google Pixel 7 · versión en inglés | 67 | 0 / 1 / 10 | 0 | 0 | 7 ms |
| iPad Mini (tableta) | 67 | 0 / 1 / 10 | 0 | 0 | 18 ms |

### Mejoras propuestas

1. **[Alta]** Botones que se montan uno encima de otro (en 2 pantallas y 1 móviles): Separar esos botones: si dos zonas táctiles se pisan, el dedo pulsa la que no quería.
2. **[Media]** Lighthouse da 58/100 de rendimiento en móvil: Eliminate render-blocking resources; Minify CSS; Minify JavaScript.
3. **[Media]** Las barras fijas tapan mucha pantalla (en 6 pantallas y 2 móviles): Las barras fijas (arriba y abajo) dejan poco espacio para el juego: hacerlas más bajas o que se oculten al desplazarse.
4. **[Media]** Texto demasiado pequeño para leer en el móvil (menos de 12 px) (en 1 pantallas y 8 móviles): Subir la letra a 12 px como mínimo (mejor 14 px para leer). En la barra de abajo, 11 px se lee mal en móviles pequeños.
5. **[Baja]** Botón justo para el dedo (24–40 px; se recomiendan 44) (en 15 pantallas y 8 móviles): Subir botones y chips a 44 px de alto (Apple) o 48 px (Android). Es la recomendación, no un fallo grave.
6. **[Baja]** Texto acortado con «…» (en 1 pantallas y 2 móviles): Comprobar que lo importante se ve antes del «…» (nombres de equipos, competiciones).
