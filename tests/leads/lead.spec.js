import {expect, test} from '@playwright/test'
import logindata from '../../testData/login.json'
import leaddata from '../../testData/leds.json'
import { login } from '../../pages/login'
import { random } from '../../utils/rondom'
import { Leads } from '../../pages/lead'

test('lead',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:'Create Lead...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill('sdfghj')
    await page.locator('//input[@name="lastname"]').fill('sdfghjk')
    await page.locator('//input[@name="company"]').fill('TestYantra')
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await expect(page.locator('//span[@class="dvHeaderText"]')).toContainText('sdfghjk')
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

test('lead JSON',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:'Create Lead...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill(leaddata.firstname)
    await page.locator('//input[@name="lastname"]').fill(leaddata.lastname)
    await page.locator('//input[@name="company"]').fill(leaddata.company_name)
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await expect(page.locator('//span[@class="dvHeaderText"]')).toContainText(leaddata.lastname)
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

test.only('leadPom',async ({page}) => {
    test.slow()
    let sigin = new login(page)
    await sigin.launch('/')   
    await sigin.operations(logindata.username,logindata.password)
    let lead = new Leads(page)
    await lead.operations(leaddata.firstname+random(),leaddata.lastname,leaddata.company_name)
})