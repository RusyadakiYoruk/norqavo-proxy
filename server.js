const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use('/', createProxyMiddleware({
  target: 'https://www.norqavo.com',
  changeOrigin: true,
  selfHandleResponse: false,
  on: {
    proxyRes: function (proxyRes) {
      delete proxyRes.headers['x-frame-options'];
      delete proxyRes.headers['content-security-policy'];
      delete proxyRes.headers['content-security-policy-report-only'];
    }
  }
}));

app.listen(PORT, () => console.log('Proxy running on port ' + PORT));
