export default async function handler(req, res) {
  try {
    const ticker = req.query.ticker || "SPY";

    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=6mo&interval=1d`;

    const response = await fetch(url);
    const json = await response.json();

    const result = json?.chart?.result?.[0];

    if (!result) {
      return res.end("No data returned");
    }

    const quotes = result.indicators.quote[0];

    const data = result.timestamp.map((t, i) => ({
      open: quotes.open[i],
      high: quotes.high[i],
      low: quotes.low[i],
      close: quotes.close[i],
    }));

    const trades = [];

    // SIMPLE TEST LOGIC (just to confirm system works)
    for (let i = 1; i < data.length; i++) {
      if (data[i].close > data[i - 1].close) {
        trades.push({
          type: "UP",
          entry: data[i].close,
          result: "TEST"
        });
      }
    }

    res.setHeader("Content-Type", "text/html");

    res.end(`
      <h1>System Working ✔</h1>
      <p>Ticker: ${ticker}</p>
      <p>Trades: ${trades.length}</p>
      <pre>${JSON.stringify(trades.slice(0, 20), null, 2)}</pre>
    `);

  } catch (err) {
    res.end("ERROR: " + err.message);
  }
}
