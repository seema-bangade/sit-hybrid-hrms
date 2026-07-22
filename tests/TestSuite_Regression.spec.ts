import {test} from "@playwright/test";
import {general} from "../lib/General";

test.describe("regression test suite",()=>{

    test("TC001-Login & Logout",async({page})=>{
        const obj = new general(page);
        await obj.openApplication();
        await obj.login();
        await obj.logout();

    });
    test("TC002 add new emp",async({page})=>{

        const obj = new general(page);
        await obj.openApplication();
        await obj.waitStatement();
        await obj.login();
        await obj.waitStatement();
        await obj.addemp();
        await obj.waitStatement();
        await obj.logout();

    })

});