import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuramos Vite para trabajar correctamente con React y JSX.
export default defineConfig({
  plugins: [react()],
});
