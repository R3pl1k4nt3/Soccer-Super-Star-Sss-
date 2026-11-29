## Informe de usabilidad en móvil

8 móviles · 3 partidos en directo por móvil. Informe completo con capturas: https://r3pl1k4nt3.github.io/Soccer-Super-Star-Sss-/auditoria/ (también en **Artifacts → informe-movil**).

**Lighthouse móvil:** rendimiento 73 · accesibilidad 98 · buenas prácticas 100 · SEO 100

| Móvil | Pantallas | Alta / media / baja | Errores | Saltos | Pintado p95 |
|---|---|---|---|---|---|
| iPhone SE (pantalla pequeña) | 67 | 0 / 0 / 11 | 0 | 0 | 22 ms |
| iPhone 13 | 67 | 0 / 0 / 11 | 0 | 0 | 26 ms |
| iPhone 13 en horizontal | 68 | 0 / 0 / 10 | 0 | 0 | 26 ms |
| Samsung Galaxy S8 (Android estrecho) | 68 | 0 / 0 / 11 | 0 | 0 | 10 ms |
| Google Pixel 7 | 67 | 0 / 0 / 11 | 0 | 0 | 11 ms |
| Google Pixel 7 en horizontal | 67 | 0 / 0 / 11 | 0 | 0 | 10 ms |
| Google Pixel 7 · versión en inglés | 69 | 0 / 0 / 11 | 0 | 0 | 9 ms |
| iPad Mini (tableta) | 66 | 0 / 0 / 10 | 0 | 0 | 23 ms |

### Mejoras propuestas

1. **[Media]** Lighthouse da 73/100 de rendimiento en móvil: Eliminate render-blocking resources; Reduce unused JavaScript.
2. **[Media]** Accesibilidad: Elements must meet minimum color contrast ratio thresholds (axe «color-contrast», en 2 pantallas).
3. **[Baja]** Botón justo para el dedo (24–40 px; se recomiendan 44) (en 15 pantallas y 8 móviles): Subir botones y chips a 44 px de alto (Apple) o 48 px (Android). Es la recomendación, no un fallo grave.
4. **[Baja]** Texto acortado con «…» (en 1 pantallas y 7 móviles): Comprobar que lo importante se ve antes del «…» (nombres de equipos, competiciones).
