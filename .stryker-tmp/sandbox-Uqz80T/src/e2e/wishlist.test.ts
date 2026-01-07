// @ts-nocheck
import { Builder, By, until, WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";

describe("Wishlist Flow E2E", () => {
  let driver: WebDriver;

  beforeAll(async () => {
    const options = new chrome.Options();
    options.addArguments("--headless");
    options.addArguments("--no-sandbox");
    options.addArguments("--disable-dev-shm-usage");

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();
    
    await driver.manage().setTimeouts({ implicit: 10000 });
  });

  afterAll(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  it("should add a product to wishlist and verify it on the wishlist page", async () => {
    await driver.get("http://localhost:3000");

    // Wait for the page to load
    await driver.wait(until.elementLocated(By.className("productTabs")), 10000);

    // Find the first product card and scroll to it
    const firstCard = await driver.findElement(By.className("product-card-premium"));
    await driver.executeScript("arguments[0].scrollIntoView(true);", firstCard);
    
    // Hover to reveal buttons
    const actions = driver.actions({ bridge: true });
    await actions.move({ origin: firstCard }).perform();

    // Click Wishlist button (the one with the heart icon)
    // Looking at ProductCardElement, it's the first button in ButtonGroup
    const wishButton = await driver.wait(until.elementLocated(By.css(".wish")), 5000);
    await driver.wait(until.elementIsVisible(wishButton), 5000);
    await wishButton.click();

    // Verify Success Modal appears
    await driver.wait(until.elementLocated(By.className("modal-content")), 5000);
    const modalTitle = await driver.findElement(By.css(".modal-header h3")).getText();
    expect(modalTitle).toContain("Added to Wishlist");

    // Close modal
    const closeButton = await driver.findElement(By.xpath("//button[text()='Continue Shopping']"));
    await closeButton.click();

    // Go to Wishlist Page
    const wishLink = await driver.findElement(By.xpath("//a[contains(@href, 'wishList')]"));
    await driver.executeScript("arguments[0].click();", wishLink);

    // Verify Wishlist Page URL
    await driver.wait(until.urlContains("/wishList"), 5000);

    // Verify product is in the wishlist table
    const productRows = await driver.findElements(By.css("tbody tr"));
    expect(productRows.length).toBeGreaterThan(0);
  }, 30000);
});
