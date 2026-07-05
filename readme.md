# OnlyFunds - Spot Engine Service 

OnlyFunds is a simulated centralised exchange. It end to end simulates how a trading application works. The current project simulates 2 types of markets . Spot and Perpetual Market.

### Context
This is a Spot Engine Service, which handles all Spot Market Requests. The core backend service sends spot market related request to a seperate queue. The Spot Engine listens to those requests and responded to another queue mentioned.

Here the Spot Engine has the core matching algorithm, consisting the heart of the market i:e Orderbook. The engine contains the orderbook, which maintains the note of current active orders. Along with that as order need to be executed at very high speeds the orderbook is stored in memory, a snapshot of orderbook is taken after frequent interverls to cope loss of data.

The Placed orders and fills are generated and are pushed to a db-queue which is later consumed by a service which batch inserts or inserts incrementally into the database. Preserving orders (logs) :)

## Setup

**Prerequisites:** Node.js 18+, a Postgres instance (local or Atlas), Redis, Minio .

```bash
git clone https://github.com/Bhargav16exd/CEX-Spot-Engine.git
cd CEX-Spot-Engine
npm install
```

Create a `.env` file in the project root:

```env
REDIS_URL=redis://localhost:6379

MINIO_ACCESS_KEY=some_access_key
MINIO_SECRET_KEY=some_secret_key
MINIO_ENDPOINT=minio

ENV=dev
```

Run it:

```bash
npm run build
npm run dev
```
## Other Supporting Services Repositories 

`Setting up this repository alone wont run, to run project end to end you need to setup below services too`

Core-Backend-Service :
https://github.com/Bhargav16exd/CEX

Spot Engine : 
https://github.com/Bhargav16exd/CEX-Spot-Engine

Perpetual Engine :
https://github.com/Bhargav16exd/CEX-Perp-Engine

WS Engine :
https://github.com/Bhargav16exd/CEX-Ws

Database Engine :
https://github.com/Bhargav16exd/CEX-DB-Engine


## More Technical Details are available here :  
```bash
https://app.notion.com/p/Projects-39072e56834880f8a442c07055654eec
```

## Author

Built by [**Bhargav16exd**](https://github.com/Bhargav16exd). Issues and PRs welcome if something looks off.

