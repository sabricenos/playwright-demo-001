import { Locator, Page } from "@playwright/test"

export class LoginPage{

    //crear variables del constructor privadas para este pageobject
    private readonly page: Page
    private readonly usernameTextbox: Locator
    private readonly passwordTextbox: Locator
    private readonly loginButtonTextbox: Locator
    //el constructor crea una instancia de la clase LoginPage
    constructor(page: Page){
        this.page = page    
        this.usernameTextbox = page.locator('input#username')
        this.passwordTextbox = page.locator('input#password')
        this.loginButtonTextbox = page.locator('button', { name: 'Iniciar sesión' })
    }

    // centralizar la URL
    async navigate(url: string) {
        await this.page.goto(url)
    }

    //ingresar credenciales y dar clic a "Ingresar sesión"
    private async fillUsername(username: string){
        await this.usernameTextbox.fill(username)
    }

    private async fillPassword(password: string){
        await this.passwordTextbox.fill(password)
    }

    private async clickOnLoginButton(){
        await this.loginButtonTextbox.click()
    }

    async doLogin(username: string, password: string){
        await this.fillUsername(username)
        await this.fillPassword(password)
        await this.clickOnLoginButton()
    }

}