import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// pdfmake 0.2 ships its fonts in a file that assigns to a top-level `this` and exports nothing.
// That works in a CommonJS bundle but not as an ES module, so the file gets a default export of
// the same shape and `pdfFonts.pdfMake.vfs` in src/services/pdf-utils.js keeps working.
const pdfmakeFonts = "pdfmake/build/vfs_fonts";

function pdfmakeFontsExport() {
  return {
    name: "pdfmake-fonts-export",
    transform: {
      // The dev server adds a version query to the file name.
      filter: { id: /[\\/]pdfmake[\\/]build[\\/]vfs_fonts\.js(\?|$)/ },
      handler(code) {
        return {
          code: `const fonts = {};\n(function () {\n${code}\n}).call(fonts);\nexport default fonts;\n`,
          map: null,
        };
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  // BUILD_PATH comes from the shell or from .env (../docs), as it did with Create React App.
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: "./",
    plugins: [react(), svgr(), pdfmakeFontsExport()],
    // Left out of pre-bundling so that the dev server serves the file through the plugin above.
    optimizeDeps: {
      exclude: [pdfmakeFonts],
    },
    server: {
      port: 3000,
    },
    build: {
      outDir: env.BUILD_PATH || "build",
      emptyOutDir: true,
    },
    test: {
      environment: "jsdom",
      globals: true,
      setupFiles: "./src/setupTests.js",
      css: false,
    },
  };
});
