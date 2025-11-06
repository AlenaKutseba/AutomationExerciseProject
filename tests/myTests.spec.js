import {test, expect} from "@playwright/test";

test.describe("first test suit", () => {

    test("verify page title", async({ page }) => {
        await page.goto("/");

        const title = await page.title();
        console.log(title);

        expect(title).toEqual("Automation Exercise");
    });

    test("verify homepage", async ({ page }) => {
        await page.goto("/");

        page.locator(".navbar-nav li:first-child a"); // can delete

        const homePageLink = page.locator(".navbar-nav li:first-child a");

        expect(homePageLink).toHaveCSS("color", "rgb(255, 165, 0)");

    });

    test("verify logo", async ({ page }) => {
        await page.goto("/");

        page.locator(".logo img");
        expect(page.locator(".logo img")).toHaveAttribute("src", "/static/images/home/logo.png");
        //OR
        //const imgUrl = await page.locator(".logo img").getAttribute("src"); //put await cause getAttribute is promise
        //expect(imgUrl).toBe("/static/images/home/logo.png")

    });

    test("verify logo1", async ({ page }) => {
        await page.goto("/");

        //page.locator(".logo img");
        //expect(page.locator(".logo img")).toHaveAttribute("src", "/static/images/home/logo.png");
        //OR
        const imgUrl = await page.locator(".logo img").getAttribute("src"); //put await cause getAttribute is promise
        expect(imgUrl).toBe("/static/images/home/logo.png")

    });

    test("verifu main menu contain products", async ({ page }) => {
        await page.goto("/");

        const mainMenuLink = page.locator(".navbar-nav li:nth-child(2) a");

        expect(mainMenuLink).toHaveAttribute("href", "/products");
    });

    test("verify when you click on product button is opened page products", async ({ page }) => {
        await page.goto("/");

        page.locator("a[href = '/products']").click();

        const productButton = page.locator("a[href = '/products']");
        await expect(productButton).toHaveCSS("color", "rgb(255, 165, 0)");

        await expect(page).toHaveURL("/products")       
        
        const productPage = await page.title();
        expect(productPage).toEqual("Automation Exercise - All Products")
    });

    // test("open cart from main page", async ({ page }) => {
    //     await page.goto("/")

    //     page.locator(".col-sm-8 li a[href='/view_cart']").click();

    //     const 
    // });
}); 

//