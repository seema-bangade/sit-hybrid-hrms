import {test} from "@playwright/test";
import {general} from "../lib/General";


test("@Regression-TC002 add new emp",async({page})=>{

    const obj = new general(page);
    await obj.openApplication();
    await obj.waitStatement();
    await obj.login();
    await obj.waitStatement();
    await obj.addemp();
    await obj.waitStatement();
    await obj.logout();

})
