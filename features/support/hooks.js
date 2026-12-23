const {
  BeforeAll,
  Before,
  After,
  AfterAll,
  setDefaultTimeout,
} = require("@cucumber/cucumber");
const puppeteer = require("puppeteer");

const BASE_URL = "http://qamid.tmweb.ru/client/index.php";
let browser;

setDefaultTimeout(60000);

BeforeAll(async () => {
  browser = await puppeteer.launch({
    channel: "chrome",
    headless: false, // браузер всегда виден
    slowMo: 100,
  });
});

// function, а не стрелка: нужен this (контекст сценария)
Before(async function () {
  this.page = await browser.newPage();
  await this.page.setViewport({ width: 1280, height: 900 });
  await this.page.goto(BASE_URL, { waitUntil: "networkidle2" });
});

After(async function () {
  await this.page?.close();
});

AfterAll(async () => {
  await browser?.close();
});
