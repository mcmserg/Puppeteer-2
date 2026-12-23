const assert = require("node:assert/strict");
const { Given, When, Then } = require("@cucumber/cucumber");
const s = require("../../lib/selectors");
const {
  getText,
  openHall,
  selectFreeSeats,
  goToPayment,
  confirmBooking,
} = require("../../lib/commands");

Given("пользователь открыл схему зала", async function () {
  await openHall(this.page);
});

When("он выбирает свободные места в количестве {int}", async function (count) {
  await selectFreeSeats(this.page, count);
});

When("переходит к оплате", async function () {
  await goToPayment(this.page);
});

When("он получает код бронирования", async function () {
  await confirmBooking(this.page);
});

When("он не выбирает ни одного места", async function () {
  const selected = await this.page.$$(s.selectedSeat);
  assert.equal(selected.length, 0);
});

Then("в заказе указано мест: {int}", async function (count) {
  const chairs = await getText(this.page, s.chairs);
  assert.equal(chairs.split(",").length, count);
});

Then("отображается электронный билет с QR-кодом", async function () {
  assert.match(await getText(this.page, s.checkTitle), /Электронный билет/);
  await this.page.waitForSelector(s.qr, { visible: true });
});

Then("кнопка «Забронировать» неактивна", async function () {
  const disabled = await this.page.$eval(s.button, (button) => button.disabled);
  assert.equal(disabled, true);
});
