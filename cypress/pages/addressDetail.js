class AddressDetail{
    checkDeliveryName(){
        return cy.get('#address_delivery').find('li.address_firstname.address_lastname')
    }
    checkDeliveryCompany(){
        return cy.get('#address_delivery').find('li.address_address1.address_address2').eq(0)
    }
    checkDeliveryAddress(){
        return cy.get('#address_delivery').find('li.address_address1.address_address2').eq(1)
    }

    checkBillingName(){
        return cy.get('#address_invoice').find('li.address_firstname.address_lastname')
    }
    checkBillingCompany(){
        return cy.get('#address_invoice').find('li.address_address1.address_address2').eq(0)
    }
    checkBillingAddress(){
        return cy.get('#address_invoice').find('li.address_address1.address_address2').eq(1)
    }
    clickPlaceOrderButton(){
         cy.contains('Place Order').click()
    }
}

export const addressPage = new AddressDetail()