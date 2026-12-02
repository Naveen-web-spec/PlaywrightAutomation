class dashboard {
    constructor(page) {
        this.page = page
        this.body = page.locator('.card-body b')
        this.cart= page.locator('[routerlink *= "/dashboard/cart"]')


    }

    async productCountandSelection(entityName) {
        const productName = this.body
        const productCount = await productName.count()
        console.log(await productName.allTextContents(), productCount)
        for (let i = 0; i < productCount; ++i)
            if (await productName.nth(i).textContent() == entityName) {
                await this.page.locator("text= Add To Cart").nth(i).click();
                break;
            }
    }

    async gotocart(){
        await this.cart.click()
    }
}
module.exports ={dashboard}