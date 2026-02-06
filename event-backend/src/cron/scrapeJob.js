import cron from "node-cron";
import scrapeEventbrite from "../scraper/eventbriteScraper.js";

const startScraper = () => {
  cron.schedule("0 */6 * * *", async () => {
    console.log("Running scraper...");
    await scrapeEventbrite();
  });
};

export default startScraper;