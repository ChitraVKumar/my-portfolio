# Portfolio of Chitra V Kumar

My portfolio site: six data projects, my experience, and how to reach me.

**[Visit the site](https://my-portfolio-dusky-ten-38.vercel.app)**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

## Projects on the site

| Project | What it shows |
|---|---|
| [E-commerce Sales Dashboard](https://github.com/ChitraVKumar/-ecommerce-sales-dashboard) | Discounts above 20% lost $135K. Python analysis and a [live web dashboard](https://chitravkumar.github.io/-ecommerce-sales-dashboard/). |
| [Telco Customer Churn](https://github.com/ChitraVKumar/telco-customer-churn) | The riskiest 20% of customers include 51% of those who leave. SQL, Python and Power BI. |
| [Bike-Share Demand Forecast](https://github.com/ChitraVKumar/Mobility-Metrics-Analysis) | 21.4% day-ahead forecast error on 3.02 million real rides, against 25.5% for the best simple rule. |
| [Manhattan Real Estate Analysis](https://github.com/ChitraVKumar/Manhattan-Real-Estate-Analysis) | 30% typical price error, against 41% for the neighborhood median. |
| [Twitter Sentiment Analysis](https://github.com/ChitraVKumar/twitter-sentiment-analysis) | 67.9% accuracy on unseen tweets, against 50.5% for VADER. |
| [TutorLens](https://github.com/ChitraVKumar/student-performance-tracker) | Student progress reports and a dashboard, built on simulated data. |

## How the site is built

- React components, styled with Tailwind CSS. Framer Motion adds the animations.
- All the text lives in [`src/constants/index.js`](src/constants/index.js), so the content can change without touching the layout.
- Light and dark themes. The site follows the visitor's system setting until they choose one.
- Animations respect the visitor's reduced motion setting.
- Vercel publishes the site when a change reaches `main`.

## Run it

You need Node.js 20 or newer.

```bash
git clone https://github.com/ChitraVKumar/my-portfolio.git
cd my-portfolio
npm install
npm run dev      # start the site locally
npm run lint     # check the code
npm run build    # build the version that gets published
```
