// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
// import './endpoint_test_helper'

// Alternatively you can use CommonJS syntax:
// require('./commands')

Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from
    // failing the test
    return false
})

// Send the openFDA API key, if there is one, with every API request the site makes.
// Set it with the CYPRESS_OPENFDA_API_KEY environment variable. It goes in a header
// rather than the URL to keep it out of error messages and screenshots.
beforeEach(() => {
  const apiKey = Cypress.env('OPENFDA_API_KEY')
  if (apiKey) {
    cy.intercept({ url: 'https://api.fda.gov/**', middleware: true }, (req) => {
      req.headers['authorization'] = `Basic ${btoa(`${apiKey}:`)}`
    })
  }
})

const loadAndAcceptDisclaimer = function (url) {
  cy.visit(url, {
    onBeforeLoad: (win) => {
      win.sessionStorage.clear()
    }
  })
  cy.get('.modal-container').find('button.bg-primary').click()

  cy.get('div.body-container').then($doc => {
    if ($doc.find('div#infographic-border').length) {
      cy.get('div#infographic-border').within(($div) => {
        cy.get('div.piechart-container > svg', {timeout: 20000}).scrollIntoView()
      })
    }
  })


}

export {loadAndAcceptDisclaimer}
