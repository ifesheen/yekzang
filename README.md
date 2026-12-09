# یک‌زنگ · Yek-Zang

**One doorbell, several shops.** A delivery feature concept for a super app: buy fruit, sweets, flowers, hygiene items and a hot meal from different shops, and receive them in one delivery instead of five or six couriers.

Designed by Feshi Shahrabi. Persian, right-to-left.

> **Independent concept.** This is a personal design exercise. It is not made by, affiliated with, or endorsed by Snapp or any other company. The screens follow the look of the Snapp super app as an interpretation; the inner screens are not copies of the real product. All numbers (prices, courier pay, commission, minutes) are assumptions for the exercise, not company data.

## Open it

| | Link |
|---|---|
| Research and case study | https://ifesheen.github.io/yekzang/ |
| Clickable app prototype (13 screens + board view) | https://ifesheen.github.io/yekzang/app.html |
| Competitor study: Uber Eats | https://ifesheen.github.io/yekzang/uber-eats.html |

The prototype works on phones and desktop. The «همه‌ی صفحه‌ها» button shows all screens side by side.

## What is inside

- `index.html`: the case study. Global examples, how it works in Iran, why six couriers cannot simply be merged, the three delivery modes, the economics with a live calculator, ideas, roadmap and sources.
- `app.html`: the clickable prototype. Home, shop page with an "another shop too" button, delivery time, shop picker with a volume bar, cart with price comparison, two-courier warning, on-route add-on, live tracking, vendor delay, handover with seals, rating, vendor panel and courier pay receipt.
- `uber-eats.html`: study of the main competitor, and the five changes it led to.
- `archive/`: earlier versions of the prototype (first plum design, Snapp-styled v2, and the version before repricing).
- `serve.mjs`: optional tiny local server.

There is no motion piece or separate mockup file for this project. The prototype's board view is the screen overview.

## The idea in three modes

1. **Right now:** two or three nearby shops, one express courier, picked up one after another.
2. **Chosen time ("party"):** up to six shops. The user says "7 pm"; the system works backwards and tells each shop when to start. A car is used when the load is large.
3. **Later:** a neighbourhood hub that holds parcels for the last courier.

Pricing used in the prototype (assumed): 60,000 toman for the first shop, 30,000 for each extra shop, 45,000 for a car. The second shop is free only for on-the-spot buying with a basket of at least 400,000 toman. Every courier stop and every minute of waiting is paid separately.

## Run it locally

No install or build. Open `index.html` or `app.html` in a browser, or:

```bash
node serve.mjs
```

then visit http://127.0.0.1:4315 (set `PORT` to change it).

Fonts: IRANSansX when installed, otherwise Vazirmatn from Google Fonts.
