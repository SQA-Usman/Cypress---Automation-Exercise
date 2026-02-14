// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import { userLogin } from "../pages/login"
import { paymentPageDetails } from "../pages/payment"
import { addressPage } from "../pages/addressDetail"
import { faker } from "@faker-js/faker"

Cypress.Commands.add('userLogin', () => {
    cy.visit('/')
    cy.contains('Signup / Login').click()
    cy.fixture('userCred.json').then(data => {
        const user = data.users[data.users.length - 1]
        userLogin.enterEmail(user.email)
        userLogin.enterPassword(user.password)
        userLogin.clickLogin()
        cy.contains('Logout').should('be.visible')
        cy.contains(`Logged in as ${user.username}`).should('be.visible')

    })
})

Cypress.Commands.add('addCarddetails', () => {
    const paymentDetails = {
        cardName: faker.person.fullName(),
        cardNumber: faker.finance.creditCardNumber(),
        cardCVV: faker.finance.creditCardCVV(),
        cardExpiryMonth: faker.number.int({ min: 1, max: 12 }).toString().padStart(2, '0'),
        cardExpiryYear: faker.number.int({ min: 2027, max: 2035 }).toString()
    }
    paymentPageDetails.enterNameonCard(paymentDetails.cardName)
    paymentPageDetails.enterCardNumber(paymentDetails.cardNumber)
    paymentPageDetails.enterCardCVC(paymentDetails.cardCVV)
    paymentPageDetails.enterCardExpiryMonth(paymentDetails.cardExpiryMonth)
    paymentPageDetails.enterCardExpiryYear(paymentDetails.cardExpiryYear)
})

Cypress.Commands.add('ValidateAddress', () => {
    cy.fixture('userData.json').then(userdata => {
        const userData = userdata.users[userdata.users.length - 1]
        addressPage.checkDeliveryName().should('contain', userData.username[0]).and('contain', userData.username[1])
        addressPage.checkDeliveryCompany().should('contain', userData.company)
        addressPage.checkDeliveryAddress().should('contain', userData.address1)

        addressPage.checkBillingName().should('contain', userData.username[0]).and('contain', userData.username[1])
        addressPage.checkBillingCompany().should('contain', userData.company)
        addressPage.checkBillingAddress().should('contain', userData.address1)
    })
})
