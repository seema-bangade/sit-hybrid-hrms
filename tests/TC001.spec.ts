import {test} from "@playwright/test";
import {general} from "../lib/General";

test("@Smoke-TC001-Login & Logout",async({page})=>{
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.logout();

})


