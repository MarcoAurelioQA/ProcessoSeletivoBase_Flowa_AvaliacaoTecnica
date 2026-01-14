import './commands'
import 'cypress-file-upload';
import '@shelex/cypress-allure-plugin';

Cypress.on('uncaught:exception', () => {
   
    return false;
});

Cypress.env({
  
});

Cypress.Screenshot.defaults({
    screenshotOnRunFailure: true,
    capture: 'runner'
});


afterEach(function () {
  const test = this.currentTest;
  const testName = test.title.replace(/[/\\?%*:|"'<>]/g, '').replace(/\s+/g, '_');

  const videoPath = `cypress/videos/${Cypress.spec.relative}`;

  cy.screenshot(testName);

  cy.task('lerVideoSeExistir', videoPath).then((videoBase64) => {
    if (videoBase64) {
      cy.allure().attachment(`${testName}.mp4`, videoBase64, 'video/mp4');
    } else {
      console.warn(`⚠️ Vídeo não encontrado em: ${videoPath}`);
    }
  });
});
