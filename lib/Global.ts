import {Page} from '@playwright/test'

export class global{

    constructor(public page: Page){

    }


    public url:string = "https://ctcorphyd.com/SureshIT/login.php" 
    public username: string = 'sureshit';
    public password: string = 'sureshit';
    public emp_name: string = 'testabbc';
    public employeefistname : string = "Suresh";
    public employeelastname : string = "hyb";



    public textbox_loginname : string = "//input[@name='txtUserName']"
    public textbox_password : string = "//input[@name='txtPassword']"
    public button_login : string = "//input[@value='Login']"
    public link_logout : string = "//a[text()='Logout']"


    public dropdown_pim : string = "//span[text()='PIM']"
    public dropdown_addemp : string = "//span[text()='Add Employee']"
    
    public frame_addemp : string = "//iframe[@name='rightMenu']"
    public text_lname : string = "//input[@id='txtEmpLastName']"
    public text_fname : string = "//input[@id='txtEmpFirstName']"
    public button_save : string = "//input[@value='Save']"


    public dropdown_searchby : string = "//select[@name='loc_code']"
    public dropdown_searchfname : string = "//option[text()='Emp. First Name']"
    public text_search : string = "//input[@name='loc_name']"
    public button_search : string = "//input[@value='Search']"
    public checkbox_select : string = "//input[@name='chkLocID[]']" //allCheck

    
    public button_delete : string = "//input[@value='Delete']"
    public label_delete : string = "//div[@class='messagebar']"
    





}