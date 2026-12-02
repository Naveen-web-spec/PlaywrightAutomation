const { Loginpage } = require('../pageobjects/loginHelper.js')
const { dashboard } = require('../pageobjects/dashboardHelper.js')
const { address, orderDetail } = require('../pageobjects/addressHelper.js')

class POmanager {
    constructor(page) {
        this.page = page
        this.loginPage = new Loginpage(page)
        this.dashboardPage = new dashboard(page)
        this.addressPage = new address(page)
        this.orderDetail = new orderDetail(page)
    }


    async getloginPage() {
        return this.loginPage
    }

    async getdashboard() {
        return this.dashboardPage
    }
    async getaddresspage() {
        return this.addressPage
    }
    async getorderDetail() {
        return this.orderDetail
    }
}

module.exports = { POmanager }
