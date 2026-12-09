# RF Craft website

Website for **RF Craft** (KvK 99957922): interior renovation and small home jobs in Limburg and Eindhoven, in Dutch, English and Persian.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # output in dist/
```

## Where to change things

- Contact details, KvK/BTW, review link: `BUSINESS` in `src/data/translations.ts`
- Services, example photos and all texts (NL / EN / FA): `src/data/translations.ts`
- Quote form: sent by e-mail to `BUSINESS.email` through [FormSubmit](https://formsubmit.co).
  The first request triggers a one-time activation e-mail to that address; click **Activate Form** in it.

## Deploy

Any static host works (Vercel, Netlify, Cloudflare Pages): build command `npm run build`, output directory `dist`.
