class apiUtils 
{
    constructor(apiPost, loginDetail) {
        this.apiPost = apiPost
        this.loginDetail = loginDetail
    }

    async getToken(){
      const apiResponse = await this.apiPost.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
        data: this.loginDetail,
      })
      const jsonData = await apiResponse.json()
      let token=jsonData.token
      return token
    }

    async createProduct (payloadDetail) {
        let response = {}
         const createProductapi = await this.apiPost.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
            data:payloadDetail,
            headers:{
              'Authorization' : await this.getToken(),
              'Content-Type' : 'application/json'
            }
          })
          const orderresponseJson = await createProductapi.json()
          let orderid = orderresponseJson.orders[0]
          console.log(orderid)
          response.orderid = orderid
          response.token = await this.getToken()
          return response
    }

  async loginAndGoToEvents (page) {
      const password =page.locator("#password")
      const signIn = page.locator("#login-btn")
      const event =page.locator("article#event-card a")
      await page.goto('https://eventhub.rahulshettyacademy.com');
      //await expect(page).toHaveTitle('EventHub — Discover & Book Events')
      await page.locator("#email").fill('nk3033@srmist.edu.in')
      await password.fill('Humana@9')
      await signIn.click()
      await page.getByText('Explore All Events').waitFor()
  }
}
module.exports = {apiUtils} ;