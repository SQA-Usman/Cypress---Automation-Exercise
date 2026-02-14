class PaymentPage {

    enterNameonCard(cardName) {
        cy.get('[data-qa="name-on-card"]').type(cardName)
    }

    enterCardNumber(cardNumber) {
        cy.get('[data-qa="card-number"]').type(cardNumber)
    }

    enterCardCVC(cardCVC) {
        cy.get('[data-qa="cvc"]').type(cardCVC)
    }

    enterCardExpiryMonth(cardexpirymonth) {
        cy.get('[data-qa="expiry-month"]').type(cardexpirymonth)
    }

    enterCardExpiryYear(cardexpiryyear) {
        cy.get('[data-qa="expiry-year"]').type(cardexpiryyear)
    }

    clickPayandConfirmButton() {
        cy.get('#submit').click()
    }

}

export const paymentPageDetails = new PaymentPage()