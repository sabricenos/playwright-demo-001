import { test, expect } from '@playwright/test'
import { CartPage } from '../../pageobjects/shopping-cart/CartPage';
import { LoginPage } from '../../pageobjects/login/LoginFile'

test('buying new products with POM', async ({ page }) => {
    const login = new LoginPage(page);
    const cart = new CartPage(page);

    // 1. Navegación y Login (Desde LoginFile.ts)
    await login.navigate('http://127.0.0.1:5500'); 

    // 2. Selección de productos
    await cart.addProductByName('Producto 1', 6);
    await cart.addProductByName('Producto 2', 1);
    await cart.addProductByName('Producto 3', 1);

    // 3. Validar totales antes de Review
    const total1 = await cart.getProductTotal('Producto 1');
    
    // 4. Ir al Carrito y Checkout
    await cart.goToReviewCart();
    // Aquí podrías validar que el total en el carrito coincida con 'total1'
    
    await cart.fillPersonalInformation();
    await cart.fillPaymentInformation();
    await cart.submitOrder();
});
