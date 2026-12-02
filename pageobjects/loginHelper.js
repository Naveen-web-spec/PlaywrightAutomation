class Loginpage{
    
    
    constructor(page) {
        this.page = page
        this.userName= page.getByRole('textbox', { name: 'email@example.com' })
        this.passWord = page.getByRole('textbox', { name: 'enter your passsword' })
        this.loginButton=page.locator('#login')
        this.body = page.locator('.card-body b').first()
    }

    async login(username,passsword) {
        await this.userName.fill(username);
        await this.passWord.press('Tab');
        await this.passWord.fill(passsword);
        await this.loginButton.click()
        await this.body.first().waitFor()
    }
    async goTo(url)
    {
        await this.page.goto(url);
    }
}module.exports = {Loginpage}