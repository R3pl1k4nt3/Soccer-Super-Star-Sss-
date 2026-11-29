## Informe de usabilidad en móvil

8 móviles · 3 partidos en directo por móvil. Informe completo con capturas: https://r3pl1k4nt3.github.io/Soccer-Super-Star-Sss-/auditoria/ (también en **Artifacts → informe-movil**).

| Móvil | Pantallas | Alta / media / baja | Errores | Saltos | Pintado p95 |
|---|---|---|---|---|---|
| iPhone SE (pantalla pequeña) | 68 | 6 / 74 / 61 | 2 | 0 | 18 ms |
| iPhone 13 | 67 | 6 / 74 / 61 | 2 | 0 | 20 ms |
| iPhone 13 en horizontal | 67 | 6 / 79 / 37 | 2 | 0 | 22 ms |
| Samsung Galaxy S8 (Android estrecho) | 67 | 6 / 74 / 61 | 1 | 0 | 9 ms |
| Google Pixel 7 | 67 | 6 / 74 / 61 | 1 | 0 | 9 ms |
| Google Pixel 7 en horizontal | 63 | 5 / 78 / 34 | 1 | 0 | 11 ms |
| Google Pixel 7 · versión en inglés | 68 | 6 / 74 / 61 | 1 | 0 | 8 ms |
| iPad Mini (tableta) | 67 | 6 / 78 / 62 | 2 | 0 | 20 ms |

### Mejoras propuestas

1. **[Alta]** Corregir los errores de JavaScript (12): cada uno puede dejar una pantalla a medias.
2. **[Alta]** Botón demasiado pequeño para el dedo (menos de 24 px) (en 9 pantallas y 8 móviles): Agrandar la zona que se puede tocar a 44×44 px como mínimo (más relleno o min-height), aunque el texto siga igual. En enlaces dentro de tablas, hacer que toda la fila sea pulsable.
3. **[Media]** Texto demasiado pequeño para leer en el móvil (menos de 12 px) (en 93 pantallas y 8 móviles): Subir la letra a 12 px como mínimo (mejor 14 px para leer). En la barra de abajo, 11 px se lee mal en móviles pequeños.
4. **[Media]** Campo de texto que hace zoom al tocarlo en iPhone (letra menor de 16 px) (en 35 pantallas y 8 móviles): Poner la letra de los campos y desplegables a 16 px: si es menor, Safari amplía la pantalla al tocarlos y hay que alejar a mano.
5. **[Media]** Las barras fijas tapan mucha pantalla (en 8 pantallas y 3 móviles): Las barras fijas (arriba y abajo) dejan poco espacio para el juego: hacerlas más bajas o que se oculten al desplazarse.
6. **[Media]** Accesibilidad: Elements must only use permitted ARIA attributes (axe «aria-prohibited-attr», en 18 pantallas).
7. **[Media]** Accesibilidad: Scrollable region must have keyboard access (axe «scrollable-region-focusable», en 6 pantallas).
8. **[Media]** Accesibilidad: Elements must meet minimum color contrast ratio thresholds (axe «color-contrast», en 4 pantallas).
9. **[Baja]** Botón justo para el dedo (24–40 px; se recomiendan 44) (en 100 pantallas y 8 móviles): Subir botones y chips a 44 px de alto (Apple) o 48 px (Android). Es la recomendación, no un fallo grave.
10. **[Baja]** Texto acortado con «…» (en 1 pantallas y 1 móviles): Comprobar que lo importante se ve antes del «…» (nombres de equipos, competiciones).
