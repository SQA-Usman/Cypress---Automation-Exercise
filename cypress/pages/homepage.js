class HomePage {
    selectCategory(categoryName, subcategoryName){
        cy.get('#accordian').find('a').contains(categoryName).click()
        cy.get(`#${categoryName}`).contains('a', subcategoryName).click()
    }
    selectBrand(brandName){
        cy.get('.brands-name').find('a').contains(brandName).click()
    }
    
    getProductCard(index) {
        return cy.get('.productinfo.text-center').eq(index)

    }
    getProductName(index, aliasName) {
        this.getProductCard(index)
            .find('p')
            .invoke('text')
            .then(name => {
                cy.wrap(name.trim()).as(aliasName)
            })
    }

    getPrductPrice(index, aliasPrice) {
        this.getProductCard(index)
            .find('h2')
            .invoke('text')
            .then(price => {
                cy.wrap(price.trim()).as(aliasPrice)
            })
    }

    clickAddtoCart(index) {
        this.getProductCard(index).contains('Add to cart').click()
    }

    clickcontinueShopping() {
        cy.get('#cartModal').contains('Continue Shopping').click()
    }

    navigateToCart() {
         cy.get('#cartModal').contains('View Cart').click()
    }

}

export const homePage = new HomePage()