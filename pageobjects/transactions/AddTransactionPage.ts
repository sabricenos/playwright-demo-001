import { Locator, Page, expect } from "@playwright/test"
import { faker } from '@faker-js/faker'

export class AddTransactionPage {
    private readonly page: Page
    private readonly addTransactionButton: Locator
    private readonly transactionDate: Locator
    private readonly transactionAmount: Locator
    private readonly transactionDescription: Locator
    private readonly saveTransactionButton: Locator
    private readonly modal: Locator
    private readonly pagination: Locator

    constructor(page: Page) {
        this.page = page
        // Selectores basados en el HTML proporcionado
        this.addTransactionButton = page.getByRole('button', { name: 'Añadir transacción' })
        this.transactionDate = page.locator('#date')
        this.transactionAmount = page.locator('#amount')
        this.transactionDescription = page.locator('#description')
        this.saveTransactionButton = page.getByRole('button', { name: 'Guardar' })
        this.modal = page.locator('#transactionModal')
        this.pagination = page.locator('#pagination')
    }

    private numeroAleatorioEntero(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    // Cambia a una página específica si es necesario
    async goToPage(pageNumber: number) {
        const pageLink = this.pagination.getByRole('link', { name: pageNumber.toString(), exact: true })
        if (await pageLink.isVisible()) {
            await pageLink.click();
        }
    }

    async addTransaction1(date: string, amount: string, description: string) {
        await this.addTransactionButton.click()
        await this.transactionDate.fill(date)
        await this.transactionAmount.fill(amount)
        await this.transactionDescription.fill(description)
        await this.saveTransactionButton.click()
        // Esperar a que el modal cierre para que la tabla se actualice
        await this.modal.waitFor({ state: 'hidden' })
    }

    async addTransaction2(date: string, description: string) {
        const monto = this.numeroAleatorioEntero(1, 1000).toString()
        await this.addTransactionButton.click()
        await this.transactionDate.fill(date)
        await this.transactionAmount.fill(monto)
        await this.transactionDescription.fill(description)
        await this.saveTransactionButton.click()
        await this.modal.waitFor({ state: 'hidden' })
        return monto; // Retornamos el monto para el expect del test
    }

    async addTransaction3(date: string) {
        const randomAmount = faker.number.int({ min: 1, max: 1000 }).toString()
        const randomDesc = faker.person.firstName()

        await this.addTransactionButton.click()
        await this.transactionDate.fill(date)
        await this.transactionAmount.fill(randomAmount)
        await this.transactionDescription.fill(randomDesc)
        await this.saveTransactionButton.click()
        await this.modal.waitFor({ state: 'hidden' })

        return { randomAmount, randomDesc }
    }
}
