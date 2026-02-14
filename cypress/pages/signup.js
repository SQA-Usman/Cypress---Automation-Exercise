
class SignupPage {

    enterName(name) {
        cy.get('[data-qa="signup-name"]').clear().type(name)
    }
    enterEmail(email) {
        cy.get('[data-qa="signup-email"]').clear().type(email)
    }
    clickSignupButton() {
        cy.get('[data-qa="signup-button"]').click()
    }
    selectTitle() {
        cy.get('#id_gender1').check()
    }
    setPassword(password) {
        cy.get('#password').type(password)
    }
    setDateofBirth(day, month, year) {
        cy.get('#days').select(day)
        cy.get('#months').select(month)
        cy.get('#years').select(year)
    }
    checkNewsletter() {
        cy.get('#newsletter').check()
    }

    checkSpecialOffers() {
        cy.get('#optin').check()
    }
    setFirstName(firstname) {
        cy.get('#first_name').clear().type(firstname)
    }
    setLastName(lastname) {
        cy.get('#last_name').clear().type(lastname)
    }
    setCompany(company) {
        cy.get('#company').clear().type(company)
    }
    setAddress(address1, address2) {
        cy.get('#address1').clear().type(address1)
        cy.get('#address2').clear().type(address2)
    }
    selectCountry(country) {
        cy.get('#country').select(country)
    }
    setState(state) {
        cy.get('#state').type(state)
    }
    setCity(city) {
        cy.get('#city').type(city)
    }
    setPostalCode(zipcode) {
        cy.get('#zipcode').type(zipcode)
    }
    setMobileNumber(mobilenumber) {
        cy.get('#mobile_number').type(mobilenumber)
    }
    clickCreateAccountButton() {
        cy.get('[data-qa="create-account"]').click()
    }

}

export const signupUser = new SignupPage()