import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        keycloakify({
            themeName: ["pydis-theme", "owlcorp-theme"],
            accountThemeImplementation: "Single-Page"
        })
    ]
});
