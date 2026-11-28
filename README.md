# Deepak Karthik — Developer Portfolio

A responsive dark-themed React portfolio built with Vite, Tailwind CSS, Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

1. Create a public repository named `deepak-portfolio` under `K-deepak-10`.
2. Keep `base: '/deepak-portfolio/'` in `vite.config.js`. If you use a different repository name, update the base path.
3. Push the project to the `main` branch.
4. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
5. The workflow in `.github/workflows/deploy.yml` builds and deploys the site.
6. Your expected URL will be `https://k-deepak-10.github.io/deepak-portfolio/`.

## Personalize before publishing

- Replace the hero initials placeholder with your own professional photo.
- Add your latest resume at `public/assets/Deepak_Karthik_Resume.pdf`.
- Add project screenshots under `public/images/` and reference them from `src/data.js`.
- Add your Crop Yield demo video URL when available.
- Add your professional email in `src/data.js`.
- Verify certificate names, issuers and dates before presenting them as completed.
- Confirm permission before publishing internship work or confidential screenshots.

## Accuracy notes

The project copy is based on details shared by the portfolio owner. Review every item before publishing. In particular, add only evidence-backed certificates, research publication details, contact information and internship screenshots. Crop Yield Prediction is described as a dataset-based model evaluation and interactive prediction app, not guaranteed future-year forecasting.
