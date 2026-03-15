const { defineConfig } = require("cypress");
const allureWriter = require("@shelex/cypress-allure-plugin/writer");

module.exports = defineConfig({
  e2e: {
    experimentalPromptCommand: true,
    baseUrl: "https://www.demoblaze.com/",
    video: true,
    screenshotOnRunFailure: true,

    setupNodeEvents(on, config) {
      allureWriter(on, config);
      return config;
    },
  },
});



