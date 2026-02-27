This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Chicago Steakhouse Hero Component

**1. Placement of Video File:**
Please place your background video in `public/videos/kitchen.mp4`. Ensure it's named exactly `kitchen.mp4`.
*(If you don't have the video yet, the component will gracefully fall back to a poster or dark gradient background.)*

**2. Running Locally:**
To view the site locally:
1. Run `npm install` to install dependencies.
2. Run `npm run dev` to start the development server.
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

**3. Swapping Videos & Optimization Guidelines:**
To swap the background video, simply replace the `kitchen.mp4` file in `public/videos/`.

**Recommended compression settings:**
- Format: H.264 (MP4 container)
- Resolution: 1080p (or 720p for better mobile performance)
- Duration: Keep the loop short (e.g., 5 to 10 seconds max)
- Bitrate: Keep the file size as small as possible (ideally under 5MB).
- Audio: Remove audio track directly from the file to save bandwidth.

## Embedded OpenTable Reservation Section

This site features an integrated OpenTable reservation widget for Bob's Steak & Chop House – San Antonio. 

**OpenTable Configuration:**
- **Restaurant ID (RID)**: `101221`
**Location**: To change the restaurant location, you only need to modify the `rid=101221` parameter inside `src/app/components/OpenTableReserveSection.tsx` on line 11.
- **Verification**: The easiest way to verify the widget is working is to run the app locally using `npm run dev` and scrolling down to the reservations section. If the widget is spinning indefinitely, check your network tab or ensure you're connected to the internet.

## Menu Management

This project uses a static data-driven menu approach to keep the restaurant immersive and performant. 
- **To update the menu**, edit the arrays inside `src/app/data/menu.ts`. The structure accepts pricing, variants (different sizes), descriptions, and individual notes. It will automatically update both the Homepage Preview grid and the `/menu` full page.

## Private Dining & Banquet Reservations

The homepage features a high-end form that submits directly to a given webhook url (for example: an `n8n` webhook node).
1. Add your floor plan image: Place a JPEG titled `floorplan-san-antonio.jpg` into the `public/images/` directory.
2. Enable Form Submissions: Create a `.env.local` file at the root of the project with your webhook url:
   ```
   NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-domain.com/webhook/something
   ```
3. Test Locally: Restart your dev server with `npm run dev` and locate the Private Dining Section at the bottom of the page. Fill out a test submission, checking the response on your n8n workflows panel!
