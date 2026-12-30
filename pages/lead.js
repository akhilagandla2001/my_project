import { dropdown } from "../utils/rondom"

export class Leads
{
    #Leads
    #CreateLead
    #salutationType
    #firstname
    #lastname
    #company
    #save
    constructor(page){
        this.page=page
        this.#Leads=page.getByRole('link',{name:'LEADS'})
        this.#CreateLead=page.locator('//img[@alt="Create Lead..."]')
        this.#salutationType=page.locator('//select[@name="salutationtype"]')
        this.#firstname=page.locator('//input[@name="firstname"]')
        this.#lastname = page.locator('//input[@name="lastname"]')
        this.#company=page.locator('//input[@name="company"]')
        this.#save=page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async operations(firstname,lastname,company)
    {
       await this.#Leads.click()
       await this.#CreateLead.click()
       await dropdown(this.#salutationType,'Ms.')
       await this.#firstname.fill(firstname)
       await this.#lastname.fill(lastname)
       await this.#company.fill(company)
       await this.#save.click()
    }
} 