const { spawn } = require("child_process");

(async () => {

    const chrome = spawn(
        `"C:/Program Files/Google/Chrome/Application/chrome.exe"`,
        ["--remote-debugging-port=9222"],
        {shell:true}
    )

    await new Promise (r => setTimeout(r, 3_000))

    const browser = await chromium.connectOverCDP("http://localhost:9222/json/protocol")
    const defaultContext = browser.contexts()[0]
    const page = defaultContext.pages()[0]

    await page.goto("linkedin.com/mynetwork")

})
()