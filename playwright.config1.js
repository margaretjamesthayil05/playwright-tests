const { devices } = require("@playwright/test");
const { permission } = require("process");

const config=({
  testDir: './tests',
  retries:1,
  workers:3,//number of parallel workers
  timeout: 30 * 1000,
  expect: {
    timeout: 30*1000
  },
  reporter:'html',//generating html report after test execution 
  projects:[
    { 
        name:'safari',
    use:{
        browserName:'webkit',
        headless:true,
        screenshot:'on',//to take screenshot on failure
        trace:'on'
         }
        },
    {
        name:'chrome',
        use:{
        browserName:'chromium',
        headless:false,
        screenshot:'on',//to take screenshot on failure
        trace:'on',
        ... devices['iPhone 11'],// either devices or viewport can be used
        ignoreHttpsErrors:true,//ignoring http(s) errors
        permissions:['geolocation'],//granting geolocation permission to the browser
        video:'retain-on-failure'
        //viewport:{width:720,height:720}
        }
    }
    ]
});
module.exports=config;//exporting the config object to use in the project
