import { resolve } from 'path';
import fs from 'fs';
import { defineConfig } from 'vite';

const serviceInputs = {};
if (fs.existsSync(resolve('our-services'))) {
  fs.readdirSync(resolve('our-services')).forEach(file => {
    if (file.endsWith('.html')) {
      const key = 'srv_' + file.replace('.html', '').replace(/[^a-zA-Z0-9]/g, '_');
      serviceInputs[key] = resolve('our-services', file);
    }
  });
}

export default defineConfig({
  plugins: [
    {
      name: 'clean-urls-dev-server',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (!req.url) return next();
          const [pathname, search] = req.url.split('?');
          if (pathname === '/about' || pathname === '/about-us') {
            req.url = '/about-us.html' + (search ? '?' + search : '');
            return next();
          }
          if (pathname && !pathname.includes('.') && pathname !== '/') {
            const potentialPath = resolve('.' + pathname + '.html');
            if (fs.existsSync(potentialPath)) {
              req.url = pathname + '.html' + (search ? '?' + search : '');
            }
          }
          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve('index.html'),
        team: resolve('team.html'),
        karthickKrishna: resolve('karthick-krishna.html'),
        enterpriseSolutions: resolve('enterprise-solutions.html'),
        securityAndTrust: resolve('security-and-trust.html'),
        caseStudies: resolve('case-studies.html'),
        careers: resolve('careers.html'),
        aboutUs: resolve('about-us.html'),
        knowMore: resolve('know-more.html'),
        collaboratedProducts: resolve('collaborated-products.html'),
        notFound: resolve('404.html'),
        microsoft: resolve('microsoft.html'),
        shopify: resolve('shopify.html'),
        salesforce: resolve('salesforce.html'),
        scavex: resolve('scavex.html'),
        qr: resolve('heliozeal-qr.html'),
        vault: resolve('heliozeal-vault.html'),
        compiler: resolve('heliozeal-compiler.html'),
        ourServices: resolve('our-services.html'),
        ourProducts: resolve('our-products.html'),
        contact: resolve('contact.html'),
        ourHighlights: resolve('our-highlights.html'),
        highlightSecureFormat: resolve('our-highlights/worlds-first-secure-format.html'),
        highlightVault: resolve('our-highlights/heliozeal-vault-security.html'),
        highlightQr: resolve('our-highlights/heliozeal-qr-telemetry.html'),
        highlightCompiler: resolve('our-highlights/heliozeal-compiler-engine.html'),
        highlightCleanArch: resolve('our-highlights/clean-architecture-standards.html'),
        highlightPartner: resolve('our-highlights/microsoft-salesforce-partner.html'),
        partneredStartups: resolve('partnered-startups.html'),
        becomePartner: resolve('become-a-partner.html'),
        privacyPolicy: resolve('privacy-policy.html'),
        ...serviceInputs
      }
    }
  }
});
