import {test} from "@playwright/test";
import {general} from "../lib/General";


test("TC004 delete new emp",async({page})=>{

    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    //await obj.addemp();
    //await obj.searchemp();
    await obj.deleteemp();

})
