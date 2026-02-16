import {test, expect} from '@playwright/test'

test('registration', async({page},testInfo) => {

    await page.goto('http://127.0.0.1:5501/register.html')

    const name = 'Sergio'
    const lastName = 'Briceno'
    const age = '37'
    const country = 'Peru'
    const sex = 'M'
    const email = 'sergio@gmail.com'
    const day = 'Jueves'

    await page.locator("id=name").fill(name)
    await page.locator("id=last-name").fill(lastName)
    await page.locator("//label[.='Edad:']/following-sibling::input").fill(age)
    await page.locator("id=country").selectOption(country)
    await page.locator(`input[value='${sex}']`).click()
    await page.locator("//label[contains(text(),'Correo')]/following-sibling::input").fill(email)
    await page.locator(`input[value='${day}']`).click()
    await page.locator("input[id='picture']").setInputFiles('images/goku.jpg')

    await testInfo.attach('register1',{
        body: await page.screenshot({fullPage:true}),
        contentType: 'image/png'
    })
    //await page.screenshot({path: 'screenshots/register1.png',fullPage:true})
    
    const [summaryPage] = await Promise.all(
        [
            page.waitForEvent('popup'),
            page.locator("button[id=save-btn]").click()
        ]
    )

    await summaryPage.waitForLoadState()
    await expect(summaryPage).toHaveTitle('Summary')

    const currentName = await summaryPage.locator("//strong[contains(text(),'Nombre')]/ancestor::p").textContent()
    const currentLastName = await summaryPage.locator("//strong[contains(text(),'Apellido')]/ancestor::p").textContent()
    const currentAge = await summaryPage.locator("//strong[contains(text(),'Edad')]/ancestor::p").textContent()
    
    expect(currentName).toContain(name)
    expect(currentLastName).toContain(lastName)
    expect(currentAge).toContain(age)

    await testInfo.attach('register2',{
        body: await summaryPage.screenshot(),
        contentType: 'image/png'
    })
    //await summaryPage.screenshot({path: 'screenshots/register2.png',fullPage:true})

    //await page.pause()

})