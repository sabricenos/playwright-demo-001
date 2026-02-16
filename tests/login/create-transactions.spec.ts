import { test, expect } from '@playwright/test'
import { AddTransactionPage } from '../../pageobjects/transactions/AddTransactionPage'
import { LoginPage } from '../../pageobjects/login/LoginFile'

const transactionDate = '2026-02-02'
let addTransactionPage: AddTransactionPage

test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page)
    addTransactionPage = new AddTransactionPage(page)
    await login.navigate('http://127.0.0.1:5501'); 
    await login.doLogin('user', 'pass')
});

test('create 2 transactions y una 3ra con número aleatorio', async ({ page }) => {
    // 1. Ejecutar acciones
    await addTransactionPage.addTransaction1(transactionDate, '123', 'Prueba 01')
    const monto2 = await addTransactionPage.addTransaction2(transactionDate, 'Prueba 02')

    // 2. Definir localizador de filas (corregido ID con 's')
    const filas = page.locator('#transactions-list tr')

    // 3. Validar Fila 1 (Índice 0)
    const fila1 = filas.nth(0);
    await expect(fila1.locator('td').nth(0)).toHaveText(transactionDate)
    await expect(fila1.locator('td').nth(1)).toHaveText('123')
    await expect(fila1.locator('td').nth(2)).toHaveText('Prueba 01')

    // 4. Validar Fila 2 (Índice 1)
    const fila2 = filas.nth(1);
    await expect(fila2.locator('td').nth(0)).toHaveText(transactionDate)
    await expect(fila2.locator('td').nth(1)).toHaveText(monto2)
    await expect(fila2.locator('td').nth(2)).toHaveText('Prueba 02')
});

test('create transactions con JS Faker', async ({ page }) => {
    // Ya existen 2 transacciones previas
    let contadorTotal = 0

    for (let i = 0; i <= 7; i++) {
        // Crear transacción
        const datos = await addTransactionPage.addTransaction3(transactionDate);
        contadorTotal++

        // LÓGICA DE PAGINACIÓN: Tu HTML pagina cada 5 elementos
        // Si el total es > 5, debemos ir a la página 2, etc.
        const paginaNecesaria = Math.ceil(contadorTotal / 5)
        await addTransactionPage.goToPage(paginaNecesaria)

        // Validar la última fila visible en la página actual
        const filaActual = page.locator('#transactions-list tr').last()
        
        await expect(filaActual.locator('td').nth(0)).toHaveText(transactionDate)
        await expect(filaActual.locator('td').nth(1)).toHaveText(datos.randomAmount)
        await expect(filaActual.locator('td').nth(2)).toHaveText(datos.randomDesc)
    }

    await page.pause()
})