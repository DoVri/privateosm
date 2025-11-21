const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// =======================================
// CONFIG OSM PRIVATE
// =======================================

// IP OSM Private kamu (WAJIB pakai http://)
const PRIVATE_OSM_IP = "http://152.42.192.247";

// Folder yang mau di-proxy otomatis
const PROXY_PATH = "/cache";

// =======================================
// REVERSE PROXY
// =======================================

app.use(
  PROXY_PATH,
  createProxyMiddleware({
    target: PRIVATE_OSM_IP,
    changeOrigin: true,
    pathRewrite: {
      [`^${PROXY_PATH}`]: `/cache`,
    },
    onProxyReq: (proxyReq, req, res) => {
      console.log(
        `[OSM-PRIVATE PROXY] ${req.originalUrl} → ${PRIVATE_OSM_IP}/cache`
      );
    },
  })
);

// Root test
app.get("/", (req, res) => {
  res.send("OSM Private Reverse Proxy Active!");
});

// Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`OSM Private Reverse Proxy running on port ${PORT}`);
});
