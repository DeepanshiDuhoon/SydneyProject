import Event from "../models/Event.js";

const scrapeEventbrite = async () => {
  const url = "https://www.eventbrite.com/d/australia--sydney/events/";

  const response = await fetch(url);
  const html = await response.text();

  /**
   * VERY SIMPLE parsing
   * This is demo-level scraping, enough for assignment
   */

  const eventRegex = /href="(https:\/\/www\.eventbrite\.com\/e\/[^"]+)"/g;

  let match;
  const links = new Set();

  while ((match = eventRegex.exec(html)) !== null) {
    links.add(match[1]);
  }

  for (const link of links) {
    const exists = await Event.findOne({ originalUrl: link });

    if (!exists) {
      await Event.create({
        title: "Sydney Event",
        originalUrl: link,
        source: "Eventbrite",
        city: "Sydney",
        status: "new",
        lastScrapedAt: new Date()
      });
    }
  }

  console.log(`Scraping done (no cheerio, no puppeteer). Found ${links.size} events`);
};

export default scrapeEventbrite;