import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    /**
     * NO hay `manualChunks` a propósito.
     *
     * Antes había uno que mandaba todo `node_modules` a un único chunk `vendor`.
     * La intención era cuidar la caché del visitante, pero el efecto real era
     * anular el code splitting de las rutas para las librerías: `zod`, `embla`
     * y `sonner` viajaban en la carga inicial aunque sólo los usara una página
     * interna. La portada pagaba el código de todas las demás.
     *
     * Tampoco se parte a mano por familias (react / ui / datos). Se probó y
     * dejaba el sitio en blanco con "Cannot read properties of undefined
     * (reading 'createContext')": al elegir los grupos a mano, un chunk que
     * necesita React puede quedar programado para evaluarse antes que el chunk
     * de React.
     *
     * El reparto automático de Rollup no tiene ninguno de los dos problemas:
     * parte del grafo de módulos, así que un módulo vive en exactamente un
     * chunk —React nunca se duplica— y el orden de evaluación lo resuelve él.
     * Las librerías que sólo usa una ruta diferida quedan en el chunk de esa
     * ruta.
     */
    chunkSizeWarningLimit: 700,
  },
}));
