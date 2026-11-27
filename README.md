# Iglesia Evangélica Pentecostal de Jesucristo (IEPJ)

Sitio web informativo de la congregación IEPJ en Ate - Santa Anita, Lima (Urb. Zavaleta, Av. Los Virreyes Mz. B Lote 13, 2do piso). Reúne los horarios de cultos semanales y dominicales, una guía y formulario para primera visita, la galería fotográfica de actividades, ministerios, prédicas, guías de discipulado y canales de contacto pastoral.

## Tecnologías

El proyecto corre sobre React 19, TypeScript y Vite 8. Los estilos usan Tailwind CSS 4 y las transiciones están implementadas con `motion` y `lucide-react`.

## Desarrollo local

Requiere Node.js y npm instalados.

```bash
npm install
npm run dev
```

El servidor de desarrollo queda disponible en `http://localhost:3000`.

Comandos disponibles en `package.json`:

- `npm run lint` ejecuta la verificación de tipos con TypeScript (`tsc --noEmit`).
- `npm run build` genera la compilación de producción en `dist/`.
- `npm run preview` levanta una vista previa del build generado.
- `npx tsx --test src/lib/churchUtils.test.ts` corre las pruebas unitarias de fechas, validación de formularios y enlaces de WhatsApp.

## Estructura del proyecto

Los textos, direcciones, horarios semanales, eventos, ministerios y la lista de fotos de la galería están centralizados en `src/data/churchData.ts`. Para actualizar fotos o cambiar datos de contacto, basta editar ese archivo.

Las secciones y bloques visuales viven en `src/components/`, mientras que las utilidades de validación y hora de Lima están en `src/lib/churchUtils.ts`. El logo y las fotografías locales se guardan en `public/` y `src/assets/images/`.
