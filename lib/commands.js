const s = require("./selectors");

async function getText(page, selector) {
  await page.waitForSelector(selector);
  return page.$eval(selector, (el) => el.textContent.trim());
}

async function clickAndNavigate(page, selector) {
  await page.waitForSelector(selector);
  await Promise.all([page.waitForNavigation(), page.click(selector)]);
}

// День 2 = завтра: сеансы этого дня ещё не начались
async function openHall(page, dayNumber = 2) {
  await page.waitForSelector(s.day(dayNumber));
  await page.click(s.day(dayNumber));
  await clickAndNavigate(page, s.seance);
  await page.waitForSelector(s.freeSeat);
}

async function selectFreeSeats(page, count) {
  const seats = await page.$$(s.freeSeat);
  if (seats.length < count) {
    throw new Error(`Свободных мест: ${seats.length}, нужно: ${count}`);
  }
  for (const seat of seats.slice(0, count)) {
    await seat.click();
  }
}

// «Забронировать»
const goToPayment = (page) => clickAndNavigate(page, s.button);
// «Получить код бронирования»
const confirmBooking = (page) => clickAndNavigate(page, s.button);

module.exports = { getText, openHall, selectFreeSeats, goToPayment, confirmBooking };
