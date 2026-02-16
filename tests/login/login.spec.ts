import {test, expect} from '@playwright/test'
import {LoginPage} from '../../pageobjects/login/LoginFile';
import {AddTransactionPage} from '../../pageobjects/transactions/AddTransactionPage';
test('login', async({page}) => {

await page.goto('http://127.0.0.1:5501/login.html')

const loginPage = new LoginPage(page)

await loginPage.doLogin('user', 'pass')

/*
await page.context().storageState({ path: 'state.json' });
const actualDate = await page.locator("//tbody[@id='transactions-list']/tr[1]/td[1]").textContent()
const actualAmount = await page.locator("//tbody[@id='transactions-list']/tr[1]/td[2]").textContent()
const actualDescription = await page.locator("//tbody[@id='transactions-list']/tr[1]/td[3]").textContent()
expect(actualDate).toEqual('2026-02-01')
expect(actualAmount).toEqual('123')
expect(actualDescription).toEqual('Prueba 02')
await page.pause()
*/

})