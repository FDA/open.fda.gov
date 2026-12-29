// / <reference types="cypress" />
import {loadAndAcceptDisclaimer} from "../../support/e2e"

const ENDPOINTS = ['Animal & Veterinary › Adverse Events', 'Devices › Classification',
  'Devices › 510k', 'Devices › Enforcement Reports', 'Devices › Adverse Events', 'Devices › PMA', 'Devices › Recalls', 'Devices › Registration',
  'Devices › UDI', 'Devices › COVID-19 Serological Testing Evaluations', 'Drugs › Enforcement Reports', 'Drugs › Drug Shortages',
  'Drugs › Drugs@FDA', 'Drugs › Adverse Events', 'Drugs › Labeling', 'Drugs › NDC Directory', 'Drugs › Orange Book',
  'Foods › Enforcement Reports', 'Foods › Adverse Events', 'Cosmetics › Adverse Events', 'Tobacco › Problem Reports',
  'Other › NSDE', 'Other › Substance', 'Other › UNII', 'Other › Historical Documents',
  'Transparency › Complete Response Letters', 'Research › Covid miRNA and Proteomics', 'Research › Tobacco Prevention Ads',
  'Research › Tobacco Digital Ads', 'Research › Tobacco Smokefree', 'Research › Tobacco Harm Menthol']

context('API Status', () => {
  beforeEach(() => {
    loadAndAcceptDisclaimer('/about/status/')
  })

  it('Status boxes should appear and show OK', () => {
    for (let i = 0; i < ENDPOINTS.length; i++) {
      cy.get('section.container>ul').find(`li.col:nth-of-type(${i + 1})`).should('be.visible').within(() => {
        cy.get('p.clr-green').should('be.visible').should('have.text', `${ENDPOINTS[i]}`)
        cy.get('p.txt-c').should('be.visible').should('have.text', `OK`)
      })
    }
  })

})
