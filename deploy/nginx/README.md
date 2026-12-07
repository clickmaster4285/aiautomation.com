# Fixing the www certificate and host (server steps)

These steps are for the server at 209.145.61.86. Run them over SSH as a user with sudo.

## What is wrong (checked 7 Dec 2026)

**DNS is correct.** `www.clickmastersaiautomation.com` is a CNAME to the apex, and the apex resolves to 209.145.61.86.

**The certificate is the problem.**
- The Let's Encrypt certificate for the apex (valid until 9 Jan 2027) lists only one name, `clickmastersaiautomation.com`. Browsers therefore reject `https://www.`.
- When nginx has no matching server block for a hostname, it serves its default site. Here the default is `clickmastersartificialintelligencecompany.com`. That is the certificate the audit saw on 3 Dec.

**The redirects are wrong.**
- `http://www.` redirects with a 301 to `https://www.`, which then fails.
- With the certificate error ignored, `https://www.` returns 200 with the whole site, so the site is duplicated on a second hostname.
- `Strict-Transport-Security: includeSubDomains` is already sent. Browsers that have visited the apex therefore refuse `www` outright and offer no way to click through.

## Steps

1. **Add www to the certificate.** This is the same certificate, re-issued with both names:

   ```sh
   sudo certbot certonly --nginx --cert-name clickmastersaiautomation.com \
     -d clickmastersaiautomation.com -d www.clickmastersaiautomation.com
   ```

   If certbot asks whether to expand the certificate, answer yes.

2. **Back up the current site file:**

   ```sh
   sudo cp /etc/nginx/sites-available/clickmastersaiautomation.com ~/clickmastersaiautomation.com.bak
   ```

   Then replace its server blocks with `clickmastersaiautomation.com.conf` from this folder. Set the upstream port to the one the app actually listens on, and keep any extra `location` blocks the current file has.

3. **Test and reload:**

   ```sh
   sudo nginx -t && sudo systemctl reload nginx
   ```

4. **Verify:**

   ```sh
   curl -sI http://www.clickmastersaiautomation.com/services   # 301 → https://clickmastersaiautomation.com/services
   curl -sI https://www.clickmastersaiautomation.com/services  # 301 → https://clickmastersaiautomation.com/services
   curl -sI http://clickmastersaiautomation.com/               # 301 → https://clickmastersaiautomation.com/
   curl -sI https://clickmastersaiautomation.com/              # 200
   echo | openssl s_client -connect clickmastersaiautomation.com:443 -servername www.clickmastersaiautomation.com 2>/dev/null \
     | openssl x509 -noout -ext subjectAltName                 # lists both names
   ```

The app also redirects `www` to the apex (`next.config.ts`), as a fallback if a `www` request ever reaches it.

## Page speed: what the server costs (checked 7 Dec 2026)

PageSpeed mobile for the homepage showed FCP 6.2 s and LCP 9.5 s. The same pages built locally, throttled the same way, paint in about 1.8 s. The difference is the server and the network path:

- **No HTTP/2.** The server only offers HTTP/1.1 (an HTTP/2 client gets `NO_APPLICATION_PROTOCOL`). The homepage needs about 16 CSS and JS files. Over HTTP/1.1 the browser opens up to 6 separate connections, and each one pays the TCP and TLS handshake again. The `listen 443 ssl http2;` lines in `clickmastersaiautomation.com.conf` fix this: every file then shares one connection. This is the biggest single fix. That syntax suits the server's nginx 1.24. On nginx 1.25.1 or later, write `listen 443 ssl;` plus `http2 on;` instead.
- **Latency.** A cached page takes about 1.2 s to the first byte from Pakistan: 0.25 s connect, 0.47 s TLS, then 0.47 s waiting for the server. Every page is static, so a CDN in front of the server would serve the HTML and files from a location near each visitor. Cloudflare's free plan does this. That is a DNS change, so decide it separately.
- **"Redirects 601 ms".** The test was run on `clickmastersaiautomation.com` without `https://`, so it measured the http → https redirect. Test `https://clickmastersaiautomation.com/` instead. Real visitors who type the bare domain still pay it once. After that, the HSTS header sends them to https directly.

After step 3, check HTTP/2:

```sh
curl -sI --http2 https://clickmastersaiautomation.com/ | head -1   # HTTP/2 200
```

## The other site on this server

`clickmastersartificialintelligencecompany.com` is nginx's default HTTPS site. Its own configuration is not changed by these steps.
