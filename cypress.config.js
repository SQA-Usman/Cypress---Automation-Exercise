const { defineConfig } = require("cypress");

module.exports = defineConfig({
  watchForFileChanges: false,
  allowCypressEnv: false,
  

  e2e: {
    baseUrl: 'https://automationexercise.com/',
    pageLoadTimeout: 120000,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
