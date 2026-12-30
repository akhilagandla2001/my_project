import {test} from '@playwright/test'
import { organization } from '../../pages/orgnaisation'
import logindata from '../../testData/login.json'
import orgadata from '../../testData/organization.json'
import { login } from '../../pages/login.js'

test.only('organization pom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let login1 = new organization(page)
    await login1.launch('/')
    await login1.operations(orgadata.OrganizationName,orgadata.Website,orgadata.TickerSymbol,orgadata.OtherEmail)
}) 