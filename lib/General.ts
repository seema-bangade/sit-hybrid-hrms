import { global } from "./Global";
import {expect} from '@playwright/test'

export class general extends global{


    async openApplication(){
        await this.page.goto(this.url);
        console.log("application opened....")


    }

    async login(){
        await this.page.locator(this.textbox_loginname).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_login).click();
        console.log("logged in....")


    }


    async addemp(){
        await this.page.locator(this.dropdown_pim).click();
        await this.page.locator(this.dropdown_addemp).click();
        //await this.page.waitForTimeout(3000);
        
        const frame = this.page.frameLocator(this.frame_addemp);
        await frame.locator(this.text_lname).fill(this.employeelastname);
        await frame.locator(this.text_fname).fill(this.employeefistname);
        //await this.page.waitForTimeout(4000);
        await frame.locator(this.button_save).click();
        //await this.page.waitForTimeout(4000);
        console.log("employee added....")
        
    }


    async searchemp(){
        //await this.page.waitForTimeout(6000);
        const frame = this.page.frameLocator(this.frame_addemp);
        await frame.locator(this.dropdown_searchby).selectOption('Emp. First Name');
        //await this.page.waitForTimeout(4000);
        await frame.locator(this.text_search).click();
        await frame.locator(this.text_search).fill(this.emp_name);
        //await this.page.waitForTimeout(4000);
        await frame.locator(this.button_search).click();
        await this.page.waitForTimeout(4000);
        await frame.locator(this.checkbox_select).check();
        
    }

    async deleteemp(){

        this.page.on('dialog', async dialog => {
        console.log(dialog.message());
        await this.page.waitForTimeout(3000);
        await dialog.accept();
        });
        const frame = this.page.frameLocator(this.frame_addemp);
        await frame.locator(this.dropdown_searchby).selectOption('Emp. First Name');
        await frame.locator(this.text_search).click();
        await frame.locator(this.text_search).fill(this.emp_name);
        await frame.locator(this.button_search).click();
        await this.page.waitForTimeout(4000);
        await frame.locator(this.checkbox_select).first().check();
        //await frame.locator(this.checkbox_select).nth(0).check();
        await this.page.waitForTimeout(4000);
        await frame.locator(this.button_delete).click();
        await expect(frame.locator(this.label_delete)).toHaveText("Successfully Deleted");
        console.log("employee deleted....")
    }

    async logout(){
        await this.page.locator(this.link_logout).click();
    }

    async waitStatement(){
        await this.page.waitForTimeout(3000);
    }
}