import { Locator, Page, expect } from "@playwright/test";
import { faker } from '@faker-js/faker';

export class CartPage {
    private readonly page: Page;
    private readonly viewCartButton: Locator;
    private readonly checkoutButton: Locator;
    private readonly placeOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.viewCartButton = page.locator("button#view-cart-btn");
        this.checkoutButton = page.locator("button#checkout-btn");
        this.placeOrderButton = page.locator("id=place-order-btn");
    }

    // --- ACCIONES DE SELECCIÓN ---
    async addProductByName(name: string, quantity: number = 1) {
        const selector = `//h5[contains(.,'${name}')]/ancestor::div[contains(@class, 'card-body')]//button`;
        for (let i = 0; i < quantity; i++) {
            await this.page.locator(selector).click();
        }
    }

    // --- CAPTURA DE TOTALES ---
    async getProductTotal(productName: string) {
        const totalLocator = this.page.locator(`//tbody[@id='cart-items']//td[contains(., '${productName}')]/ancestor::tr//td[4]`);
        return await totalLocator.innerText();
    }

    async goToReviewCart() {
        await this.viewCartButton.click();
        await expect(this.page).toHaveTitle('Review Cart');
    }

    // --- FORMULARIO DE CHECKOUT ---
    async fillPersonalInformation() {
        await this.checkoutButton.click();
        await expect(this.page).toHaveTitle('Checkout');
        
        await this.page.locator("id=name").fill(faker.person.fullName());
        await this.page.locator("id=email").fill(faker.internet.email());
        await this.page.locator("id=address").fill(faker.location.streetAddress());
    }

    async fillPaymentInformation() {
        await this.page.locator("//a[@href='#paymentInfo']").click();
        
        // La lógica de fecha que definimos
        const fecha = faker.date.future({ years: 4 });
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const anio = fecha.getFullYear();
        const fechaExpiracion = `${mes}-${anio}`;

        await this.page.locator("id=card-number").fill(faker.finance.creditCardNumber());
        await this.page.locator("id=card-expiry").fill(fechaExpiracion);
        await this.page.locator("id=card-cvc").fill(faker.finance.creditCardCVV());
    }

    async submitOrder() {
        await this.placeOrderButton.click();
        const successMsg = this.page.locator("//h4[contains(.,'Tu compra fue exitosa')]");
        await expect(successMsg).toBeVisible();
    }
}
