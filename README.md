# BinGo client

The website of BinGo, a smart waste collection and recycling platform for homes and businesses. Customers request a pickup, operators collect and sort the waste, and admins manage everything.

- Live website: https://bingo-client-iota.vercel.app
- Live API: https://bingo-server-two.vercel.app
- Server repository: https://github.com/ArifBillah792/bingo-server

## Features

- **Public pages:** home, about, services and waste categories, with categories, prices and areas from the database.
- **Login:** email and password or Google. Each role has its own protected dashboard.
- **Customer:** request a pickup in four steps, follow its status, cancel it before collection, pay online with SSLCommerz, and see payments and the recycling summary.
- **Operator:** confirm the pickup date, record the real weights, confirm the final fee, and record how the waste was sorted.
- **Admin:** manage categories, operators, areas, recycling centers and requests, with charts for waste, revenue and recycling.
- **AI assistant:** answers questions about waste, recycling and how BinGo works.
- Search, filters, sorting and pagination in the lists, in-app notifications, and custom error pages. It works on phones, tablets and computers.

## Tech stack

Next.js (App Router), React, JavaScript, Tailwind CSS, shadcn/ui, Motion, Recharts, Better Auth client, Zod.

## Run it on your computer

You need Node.js 20.9 or newer, and the [server](https://github.com/ArifBillah792/bingo-server) running on port 5000.

```bash
git clone https://github.com/ArifBillah792/bingo-client.git
cd bingo-client
npm install
```

Copy `.env.example` to `.env.local`, then start the website:

```bash
npm run dev
```

Open http://localhost:3000.

Other commands: `npm run lint` checks the code, `npm run build` makes the production version, and `npm start` runs that version.

## Environment variables

| Name | What it is |
|---|---|
| `API_URL` | Address of the Express server. Next.js forwards every `/api` request to it. |

`API_URL` is also used by `npm run build`, so set it before building.
