# Cheebo

Next.js frontend for Cheebo, a Biffle spinoff. The site will follow the biffle.ai pages and design, and it talks to the same Biffle APIs.

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — lint

Set `SITE_URL` to the public Cheebo origin before a production build so the
sitemap, canonical URLs, and social previews use the deployed domain.
Account, checkout, and verification pages are excluded from indexing.

## Site structure

- `src/app/(site)` holds public pages, creator registration, sign-in, and checkout.
- `src/app/(verification)` holds the camera flow and its app WebView entry point.
- `src/app/api/biffle` forwards supported operations to Biffle. `src/lib/biffle`
  holds the corresponding client code.
- `public/images` holds site assets, including the Google Play icon from
  `biffle_chat_web`.

## Biffle integration

Create `.env.local` to override the defaults. Set
`BIFFLE_API_URL` to your test or production backend. If verification uses a
separate backend, set `BIFFLE_VERIFICATION_API_URL` too. The download page uses
`CHEEBO_APP_URL` when set and otherwise labels and links to Biffle’s listing.

Creator registration uses the Biffle agencies, languages, and application APIs.
The confirmation page acknowledges submission. Biffle handles application
review. Phone sign-in uses Biffle’s OTP flow and keeps the login token in an
HTTP-only cookie.

### AWS Face Liveness

The app can open `/creator-verification?token=...` using its Biffle token. Web
users can also sign in and open `/creators/verify`. The verification backend
creates the Rekognition session, issues short-lived streaming credentials, and
evaluates the result. Use the backend’s Rekognition region for
`NEXT_PUBLIC_AWS_REGION` and serve the camera page over HTTPS or localhost.
See [AWS Face Liveness setup](https://docs.aws.amazon.com/rekognition/latest/dg/face-liveness-programming-api.html)
for the backend and streaming IAM permissions.

### Checkout

Biffle owns coin pack prices, order creation, and payment verification. Set
`BIFFLE_PAYU_ENABLED=true` on a backend that supports the web PayU endpoints.
Configure that backend to return users to the Cheebo
`/payu/callback` or `/pay/result` page with the transaction details after
handling the PayU notification. Use a PayU test account for checkout testing.
With web checkout disabled, the coins page links users to the app.

### Discovery

Explore and Live require a Biffle sign-in. The pages read availability and
active rooms from Biffle and refresh every 30 seconds while visible. Private
calls and joining a live room continue in the app.
