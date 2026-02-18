import { homePage } from "../pages/homepage"
import { cartPage } from "../pages/cart"
import { addressPage } from "../pages/addressDetail"
import { paymentPageDetails } from "../pages/payment"
import { faker } from "@faker-js/faker"
import { productPage } from "../pages/productPage"
import { logoutUser } from "../pages/logout"


describe('Checkout flow - single Product', () => {
    beforeEach('Login with valid user', () => {
        cy.userLogin()
    })

    it('should correctly checkout single product', () => {

        // Get the product name, price and navigate to cart
        homePage.getProductName(0, 'ProductName')

        homePage.getPrductPrice(0, 'ProductPrice')

        homePage.clickAddtoCart(0)

        // Validate the modal
        cy.get('.modal-content').contains('Added!').should('be.visible')

        homePage.navigateToCart()

        // Validate product name, price and quanity on cart
        cy.get('@ProductName').then(name => {
            cartPage.cartProductName(0).should('contain', name.trim())
        })
        cy.get('@ProductPrice').then(price => {
            cartPage.cartProductPrice(0).should('contain', price.trim())
        })
        cartPage.cartProductQuantity(0).invoke('text').should('eq', '1')

        // Checkout
        cartPage.ProceedtoCheckOut()

        // Validate Address page
        cy.ValidateAddress()

        // Navigate to payemnt page
        addressPage.clickPlaceOrderButton()

        // Entering Payment page details
        cy.addCarddetails()

        // Confirm the order
        paymentPageDetails.clickPayandConfirmButton()

        // Check success message
        cy.contains('Order Placed!').should('be.visible')

        // Navigate to home page
        cy.get('[data-qa="continue-button"]').click()

        // Verfiy navigation to home page
        cy.url().should('eq', 'https://automationexercise.com/')


    })

    it('Should correctly checkout - single product multi qunatities', () => {
        const quanity = 5
        productPage.openProduct(0)
        productPage.captureProductDetails('ProductName', 'ProductPrice')
        productPage.setQuanity(quanity)
        productPage.clickAddtoCartButton()
        cy.get('.modal-content').contains('Added!').should('be.visible')
        productPage.navigatetoCart()

        cy.get('@ProductName').then(name => {
            cartPage.cartProductName(0).should('contain', name.trim())
        })

        cy.get('@ProductPrice').then(priceText => {
            const price = Number(priceText.replace('Rs. ', ''))
            cartPage.cartProductPrice(0).should('contain', priceText.trim())

            cartPage.cartProductQuantity(0).invoke('text').then(qtyText => {
                const qty = Number(qtyText)
                expect(qty).to.eq(quanity)

                const expectedTotal = price * qty

                cartPage.cartProductTotalValidation(0, expectedTotal)
            })
        })
        // Navigate to address detail page
        cartPage.ProceedtoCheckOut()

        // Validate address detail page
        cy.ValidateAddress()
        // Navigate to card details page
        addressPage.clickPlaceOrderButton()

        // Entering card details
        cy.addCarddetails()

        // Place the order
        paymentPageDetails.clickPayandConfirmButton()

        // Check success message
        cy.contains('Order Placed!').should('be.visible')

        // Navigate to home page
        cy.get('[data-qa="continue-button"]').click()

        // Verfiy navigation to home page
        cy.url().should('eq', 'https://automationexercise.com/')




    })

    it('Test multiple product with 1 quantity', () => {
        // Add 1st product to cart
        homePage.getProductName(2, 'FirstProductName')
        homePage.getPrductPrice(2, 'FirstProductPrice')
        homePage.clickAddtoCart(2)
        // Validate pop up
        cy.contains('Added!').should('be.visible')

        // click on continue shopping
        homePage.clickcontinueShopping()

        // Add 2nd product
        homePage.getProductName(3, 'SecondProductName')
        homePage.getPrductPrice(3, 'SecondProductPrice')
        homePage.clickAddtoCart(3)

        // Validate pop up
        cy.contains('Added!').should('be.visible')

        // Navigate to cart
        homePage.navigateToCart()

        // Validation on cart page
        cy.get('@FirstProductName').then(FirstProductName => {
            cartPage.cartProductName(0).should('contain', FirstProductName)
        })
        cy.get('@FirstProductPrice').then(FirstProductPrice => {
            cartPage.cartProductPrice(0).should('contain', FirstProductPrice)
        })
        cy.get('@SecondProductName').then(SecondProductName => {
            cartPage.cartProductName(1).should('contain', SecondProductName)
        })
        cy.get('@SecondProductPrice').then(SecondProductPrice => {
            cartPage.cartProductPrice(1).should('contain', SecondProductPrice)
        })
        // Validate Quantity
        cartPage.cartProductQuantity(0).should('contain', '1')
        cartPage.cartProductQuantity(1).should('contain', '1')

        // Navigate to address page
        cartPage.ProceedtoCheckOut()

        // Validate address page
        cy.ValidateAddress()

        // Navigate to Add card details page
        addressPage.clickPlaceOrderButton()

        // Enter card details
        cy.addCarddetails()

        // Proceed to checkout
        paymentPageDetails.clickPayandConfirmButton()

        // validate success message
        cy.contains('Order Placed!').should('be.visible')

        // Navigate to home page
        cy.get('[data-qa="continue-button"]').click()

        // Verfiy navigation to home page
        cy.url().should('eq', 'https://automationexercise.com/')


    })

    it('Test multiple products with multiple quanitites', () => {
        // getting the attributes for product
        const products = [
            { index: 6, qty: 3, name: '1stProductName', price: '1stProductPrice' },
            { index: 7, qty: 5, name: '2ndProductName', price: '2ndProductPrice' }
        ]
        // using each loop to loop through all the products
        products.forEach((product, i) => {
            productPage.openProduct(product.index)
            productPage.captureProductDetails(product.name, product.price)
            productPage.setQuanity(product.qty)

            if (i === products.length - 1) {
                productPage.clickAddtoCartButton()
                cy.contains('Added!').should('be.visible')
                productPage.navigatetoCart()
            } else {
                productPage.navigateAddtoCartandContinue()
                productPage.navigatetoHomePage()
            }
        })
        // Cart page validations 
        // for each loop validate all the products shown in cart
        products.forEach((products, i) => {

            cy.get(`@${products.name}`).then(name => {
                cartPage.cartProductName(i).should('contain', name)
            })

            cy.get(`@${products.price}`).then(priceText => {
                const Price = Number(priceText.replace(/[^0-9]/g, ''))
                cartPage.cartProductPrice(i).should('contain', priceText.trim())
                cy.log(`PRICE TEXT: ${priceText}`)

                cartPage.cartProductQuantity(i).invoke('text').then(qtyText => {
                    const quanity = Number(qtyText)
                    expect(quanity).to.eq(products.qty)

                    const expectedTotal = Price * quanity

                    cartPage.cartProductTotalValidation(i, expectedTotal)
                })

            })
        })
        // Naviagte to Address page
        cartPage.ProceedtoCheckOut()

        // Address page validations
        cy.ValidateAddress()

        // Navigate to add card details page
        addressPage.clickPlaceOrderButton()

        // Add card details
        cy.addCarddetails()

        // Place the order
        paymentPageDetails.clickPayandConfirmButton()

        // validate success message
        cy.contains('Order Placed!').should('be.visible')

        // Navigate to home page
        cy.get('[data-qa="continue-button"]').click()

        // Verfiy navigation to home page
        cy.url().should('eq', 'https://automationexercise.com/')

    })
    it('Checkout by selecting cateogory', () => {
        // Seelct product from Category and add to cart it
        homePage.selectCategory('Kids', 'Dress')
        homePage.getProductName(0, 'productName')
        homePage.getPrductPrice(0, 'productPrice')
        homePage.clickAddtoCart(0)
        homePage.navigateToCart()

        // Cart Validations
        cy.get('@productName').then(name => {
            cartPage.cartProductName(0).should('contain.text', name)
        })
        cy.get('@productPrice').then(price => {
            cartPage.cartProductPrice(0).should('contain.text', price)
        })
        cartPage.cartProductQuantity(0).invoke('text').should('eq', '1')

        // Naviagte to addree detail page
        cartPage.ProceedtoCheckOut()

        // address detail page validations
        cy.ValidateAddress()

        // Proceed to enter card details page
        addressPage.clickPlaceOrderButton()

        // Enter card details
        cy.addCarddetails()

        // Place order
        paymentPageDetails.clickPayandConfirmButton()

        // validate success message
        cy.contains('Order Placed!').should('be.visible')

        // Navigate to home page
        cy.get('[data-qa="continue-button"]').click()

        // Verfiy navigation to home page
        cy.url().should('eq', 'https://automationexercise.com/')

    })

    it('Checkout by selecting Brand', () => {
        // Seelct product from Category and add to cart it
        homePage.selectBrand('Biba')
        homePage.getProductName(0, 'productName')
        homePage.getPrductPrice(0, 'productPrice')
        homePage.clickAddtoCart(0)
        homePage.navigateToCart()

        // Cart Validations
        cy.get('@productName').then(name => {
            cartPage.cartProductName(0).should('contain.text', name)
        })
        cy.get('@productPrice').then(price => {
            cartPage.cartProductPrice(0).should('contain.text', price)
        })
        cartPage.cartProductQuantity(0).invoke('text').should('eq', '1')

        // Naviagte to addree detail page
        cartPage.ProceedtoCheckOut()

        // address detail page validations
        cy.ValidateAddress()

        // Proceed to enter card details page
        addressPage.clickPlaceOrderButton()

        // Enter card details
        cy.addCarddetails()

        // Place order
        paymentPageDetails.clickPayandConfirmButton()

        // validate success message
        cy.contains('Order Placed!').should('be.visible')

        // Navigate to home page
        cy.get('[data-qa="continue-button"]').click()

        // Verfiy navigation to home page
        cy.url().should('eq', 'https://automationexercise.com/')

        // Logout the user
        logoutUser.logoutheUser()
        // validate user is log out
        cy.url().should('eq', 'https://automationexercise.com/login')

    })

    it.only('Validate delete product from cart', () => {
        // Add product to carfd
        homePage.getProductName(3, 'productName')
        homePage.getPrductPrice(3, 'productPrice')
        homePage.clickAddtoCart(3)
        homePage.navigateToCart()

        // validate the cart
        cy.get('@productName').then(name => {
            cartPage.cartProductName(0).should('contain', name)
        })
        cy.get('@productPrice').then(price => {
            cartPage.cartProductPrice(0).should('contain', price)
        })
        // delete product from cart
        cartPage.deletefromCart(0)
        // Validate product is deleted
        cy.contains('Cart is empty!').should('be.visible')
    })

})