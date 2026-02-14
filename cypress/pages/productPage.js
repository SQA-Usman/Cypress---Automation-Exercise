class ProductPage {
    openProduct(index) {
        return cy.get('.product-image-wrapper').eq(index).contains('View Product').click()
    }
    captureProductDetails(nameAlias, priceAlias) {
        cy.get('.product-information h2', { timeout: 10000 }).invoke('text').then(nametext => {
            cy.wrap(nametext).as(nameAlias) 
        cy.log(`Product Name Wrapped : ${nametext.trim()}`)

        cy.get('.product-information span span').invoke('text').then(pricetext => {
        cy.wrap(pricetext).as(priceAlias)
         cy.log(`Product Price Wrapped : ${pricetext.trim()}`)
        })
        })
        

    }
    setQuanity(quanity){
        cy.get('#quantity').clear().type(quanity)
    }
    clickAddtoCartButton(){
        cy.contains('Add to cart').click()
    }
    navigateAddtoCartandContinue(){
        cy.contains('Add to cart').click()
        cy.get('#cartModal').contains('Continue Shopping').click()
    }
    navigatetoHomePage(){
        cy.contains('Home').click()
    }
    navigatetoCart(){
        cy.get('.modal-content').contains('View Cart').click()
    }
}

export const productPage = new ProductPage()