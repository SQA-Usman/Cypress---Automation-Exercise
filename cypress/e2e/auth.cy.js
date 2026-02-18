import { faker } from '@faker-js/faker';
import { signupUser } from '../pages/signup';
import { userLogin } from '../pages/login';

describe('User signup and login', () => {
    it('should allow new user Signup', () => {
        const userDetails = {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            password: faker.internet.password(),
            username: faker.person.fullName(),
            company: faker.company.name(),
            address1: 'East Bruswich ',
            address2: '2nd block',
            state: 'Toronto',
            city: 'Toronto City'

        }

        cy.visit('/')
        cy.contains('Signup / Login').click()
        signupUser.enterName(userDetails.username)
        signupUser.enterEmail(userDetails.email)
        signupUser.clickSignupButton()
        signupUser.selectTitle()
        signupUser.setPassword(userDetails.password)
        signupUser.setDateofBirth('22', '12', '1999')
        signupUser.checkNewsletter()
        signupUser.checkSpecialOffers()
        signupUser.setFirstName(userDetails.firstName)
        signupUser.setLastName(userDetails.lastName)
        signupUser.setCompany(userDetails.company)
        signupUser.setAddress(userDetails.address1, userDetails.address2)
        signupUser.selectCountry('Canada')
        signupUser.setState(userDetails.state)
        signupUser.setCity(userDetails.city)
        signupUser.setPostalCode('22441')
        signupUser.setMobileNumber(faker.phone.number('05########'))
        signupUser.clickCreateAccountButton()

        cy.contains('Account Created').should('be.visible')
        cy.contains('Continue').click()
        cy.contains('Logged in as').should('be.visible')

        cy.readFile('cypress/fixtures/userCred.json').then(data => {
            data.users.push({
                email: userDetails.email,
                password: userDetails.password,
                username: userDetails.username,
                isValid: true

            })
            cy.writeFile('cypress/fixtures/userCred.json', data)
        })

        cy.readFile('cypress/fixtures/userData.json').then(data => {
            data.users.push({
                username: [userDetails.firstName, userDetails.lastName],
                company: userDetails.company,
                address1: userDetails.address1,
                address2: userDetails.address2,
                state: userDetails.state,
                city: userDetails.city
            })
            cy.writeFile('cypress/fixtures/userData.json', data)
        })

    })



    it('Valid user should login to application', () => {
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

    it.only('Should not login with invalid email', () => {
        cy.visit('/')
        cy.contains('Signup / Login').click()
        cy.fixture('userCred').then(data => {
            const invalidUser = data.users.find(user => user.isValid === false)
            userLogin.enterEmail(invalidUser.email)
            userLogin.enterPassword(invalidUser.password)
            userLogin.clickLogin()
            cy.contains('Your email or password is incorrect!').should('be.visible')
        })
    })
})