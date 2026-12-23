const puppeteer = require("puppeteer");
const s = require("../lib/selectors");
const {
  getText,
  openHall,
  selectFreeSeats,
  goToPayment,
  confirmBooking,
} = require("../lib/commands");

const BASE_URL = "http://qamid.tmweb.ru/client/index.php";

describe("Бронирование билетов", () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      channel: "chrome",
      headless: false, // браузер всегда виден
      // пауза между действиями, мс
    });
  });

  beforeEach(async () => {
    page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(BASE_URL, { waitUntil: "networkidle2" });
  });

  afterEach(async () => {
    await page.close();
  });

  afterAll(async () => {
    await browser.close();
  });

  test.each([
    ["одного билета", 1],
    ["двух билетов", 2],
  ])("Happy path: бронирование %s", async (_name, count) => {
    // Given: открыта схема зала
    await openHall(page);

    // When: выбраны свободные места и подтверждена бронь
    await selectFreeSeats(page, count);
    await goToPayment(page);
    const chairs = await getText(page, s.chairs);
    await confirmBooking(page);

    // Then: получен электронный билет с QR-кодом
    expect(chairs.split(",")).toHaveLength(count);
    expect(await getText(page, s.checkTitle)).toContain("Электронный билет");
    await page.waitForSelector(s.qr, { visible: true });
  });

  test("Sad path: нельзя забронировать без выбора места", async () => {
    // Given: открыта схема зала
    await openHall(page);

    // When: ни одно место не выбрано
    const selected = await page.$$(s.selectedSeat);

    // Then: кнопка «Забронировать» неактивна
    expect(selected).toHaveLength(0);
    expect(await page.$eval(s.button, (button) => button.disabled)).toBe(true);
  });
});
