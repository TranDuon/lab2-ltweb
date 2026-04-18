import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    // CodeSandbox preview (*.csb.app) — Vite chặn host lạ nếu không khai báo
    allowedHosts: true,
  },
  // Một số môi trường chạy `vite preview` thay vì `dev` — cần cấu hình tương tự
  preview: {
    host: true,
    port: 3000,
    allowedHosts: true,
  },
});
