class LoginPage{
    enterEmail(email){
        cy.get('[data-qa="login-email"]').type(email)
    }

    enterPassword(password){
        cy.get('[data-qa="login-password"]').type(password)
    }

    clickLogin(){
        cy.get('[data-qa="login-button"]').click()
    }
    
}
export const userLogin = new LoginPage()