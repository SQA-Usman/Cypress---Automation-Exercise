class LogOut{
    logoutheUser(){
        cy.contains(' Logout').click()

    }
}
export const logoutUser = new LogOut()