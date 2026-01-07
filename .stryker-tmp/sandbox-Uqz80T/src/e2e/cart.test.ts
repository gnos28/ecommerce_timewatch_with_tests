// @ts-nocheck
import { Builder, By, until, WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";

describe("Cart Flow E2E", () => {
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

  it("should add a product to cart and verify details", async () => {
    await driver.get("http://localhost:3000");

    // Wait for the page to load
    await driver.wait(until.elementLocated(By.className("productTabs")), 10000);

    // Find the first "Add to Cart" button in the active tab (Offers)
    // We need to be careful with selectors.
    // In ProductCard, the button has className "btnAddToCart" (I added it in previous session?)
    // Let me check ProductCardElement in src/components/productSlider/utility.tsx
    
    // Find the first product card and hover over it to reveal the button
    const firstCard = await driver.findElement(By.className("product-card-premium"));
    await driver.executeScript("arguments[0].scrollIntoView(true);", firstCard);
    
    const actions = driver.actions({ bridge: true });
    await actions.move({ origin: firstCard }).perform();

    const addToCartButton = await driver.wait(until.elementLocated(By.xpath("//button[text()='Add to Cart']")), 5000);
    await driver.wait(until.elementIsVisible(addToCartButton), 5000);
    await addToCartButton.click();
    await driver.wait(until.elementLocated(By.className("modal-content")), 5000);
    const modalTitle = await driver.findElement(By.css(".modal-header h3")).getText();
    expect(modalTitle).toContain("Added to Cart");

    // Close modal (if there's a close button) or wait for it to disappear
    // Usually it disappears by itself or has an "OK" button.
    const okButton = await driver.findElement(By.xpath("//button[text()='Continue Shopping']"));
    await okButton.click();

    // Go to Cart Page
    // Click on the cart icon (usually in TopHeader or Navbar as a link)
    const cartLink = await driver.findElement(By.xpath("//a[contains(@href, 'shoppingCart')]"));
    await driver.executeScript("arguments[0].click();", cartLink);

    // Verify Cart Page URL
    await driver.wait(until.urlContains("/shoppingCart"), 5000);

    // Verify product is in the table
    const productRows = await driver.findElements(By.css("tbody tr"));
    expect(productRows.length).toBeGreaterThan(0);

    // Verify Subtotal calculation in Order Summary
    const subtotalText = await driver.findElement(By.css(".cartSum .d-flex span")).getText();
    expect(subtotalText).toContain("$");
  }, 30000);
});
