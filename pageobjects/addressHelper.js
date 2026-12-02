const { expect } = require('@playwright/test');

class address {

    constructor(page) {
        this.page = page
        this.country = page.getByPlaceholder("Select Country")
        this.addressbtn = page.locator('.user__address button')
        this.submitbtn = page.locator('.action__submit')
    }

    async fillAddress() {
        await this.country.pressSequentially('ind')
        await this.addressbtn.first().waitFor()
        const addrress = this.addressbtn
        const countdown = await addrress.count()
        console.log(await addrress.allTextContents());
        for (let i = 0; i < countdown; ++i) {
            if (await addrress.nth(i).textContent() === ' India') {
                await addrress.nth(i).click()
                break;
            }
        }
        await this.submitbtn.click()
        await this.page.locator('.em-spacer-1 .ng-star-inserted').waitFor()
 }
}

class orderDetail {
    constructor(page) {
        this.page = page
        this.orderBtn = page.getByRole('button', {name: '  ORDERS'})
        this.viewBtn = page.getByRole('button', { name: 'View' })
    }

    async order(orderid) {
        await this.orderBtn.click()
        await expect(this.page.getByText(orderid)).toBeVisible()
        const roleButton = await this.viewBtn.count()
        for (let i = 0; i < roleButton; ++i) {
            console.log(await this.page.locator('.ng-star-inserted [scope="row"]').nth(i).textContent())
            if (await this.page.locator('.ng-star-inserted [scope="row"]').nth(i).textContent() === orderid) {
                await this.page.getByRole('button', { name: 'View' }).nth(i).click()
                break;
            }
        }
    }

}
module.exports = { address, orderDetail }