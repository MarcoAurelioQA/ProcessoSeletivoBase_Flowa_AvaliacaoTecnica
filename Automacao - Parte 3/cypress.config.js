const { defineConfig } = require('cypress')
const allureWriter = require('@shelex/cypress-allure-plugin/writer');
const webpackPreprocessor = require('@cypress/webpack-preprocessor');
const fs = require('fs');

module.exports = defineConfig({
  video: true,
  videosFolder: 'cypress/videos',
  screenshotsFolder: 'cypress/screenshots',
  pageLoadTimeout: 120000,
  projectId: '',
  chromeWebSecurity: false,
  experimentalSessionAndOrigin: true,
  e2e: {
    //baseUrl: "",
    chromeWebSecurity: false,
    reporter: "cypress-multi-reporters",
    reporterOptions: {
      allureReuseAfterSpec: true
    },
    watchForFileChanges: false,
    

    setupNodeEvents(on, config) {

      on('file:preprocessor', webpackPreprocessor);
      allureWriter(on, config);

      const environmentName = config.env.environmentName || 'default'
      const environmentFilename = `./settings-${environmentName}.json`
      console.log('loading %s', environmentFilename)
      const settings = require(environmentFilename)
      if (settings.baseUrl) {
        config.baseUrl = settings.baseUrl
      }
      if (settings.env) {
        const plugins = require('./cypress/plugins/index.js')(on, config);
        config.env = {
          ...config.env,
          ...settings.env,
          ...plugins, 
          ...this.experimentalSessionAndOrigin
        }
      }
      console.log('loaded settings for environment %s', environmentName)

      on('task', {
        lerVideoSeExistir(videoPath) {
          if (fs.existsSync(videoPath)) {
            const videoBuffer = fs.readFileSync(videoPath);
            return videoBuffer.toString('base64');
          }
          return null;
        },
      });


      return config
    },

    experimentalOriginDependencies: true,
    specPattern: 'cypress/**/*.feature',
    excludeSpecPattern: '**/*.ignore.feature',
    "viewportWidth": 1400,
    "viewportHeight": 900,
  },
})