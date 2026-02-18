class CartPage {
    cartProductName(index) {
        return cy.get('.cart_description h4 a').eq(index)
    }
    cartProductPrice(index) {
        return cy.get('.cart_price p').eq(index)
    }

    cartProductQuantity(index) {
       return cy.get('.cart_quantity button').eq(index)

    }

    cartProductTotal(index){
        return cy.get('.cart_total_price').eq(index)
    }
    cartProductTotalValidation(index, expectedTotal){
        this.cartProductTotal(index).invoke('text').then(total => {
            const actual = Number(total.replace('Rs. ', ''))
            expect(actual).to.eq(expectedTotal)
        })
    }
    ProceedtoCheckOut() {
        cy.contains('Proceed To Checkout').click()
    }

    deletefromCart(index){
        cy.get('.cart_quantity_delete').eq(index).click()

    }
}

export const cartPage = new CartPage()