const {test,expect } = require("@playwright/test");
const fs = require('fs');//file system module
const path = require('path');//path module
//const xlsx = require('xlsx');//xlsx module
const ExcelDemo = require("../ExcelDemo");
test('Excel operations test', async ({page})=>{
  await page.goto("https://selenium.qabible.in/");
  await page.getByText('TABLE').click();
  await page.getByText('Table Data Download').click();
  await expect(page.locator("//span[normalize-space()='Excel']")).toBeVisible();

  // Ensure downloads dir exists
  const downloadsDir = path.join(process.cwd(), 'downloads');//downloads folder in current working directory
  if (!fs.existsSync(downloadsDir)) fs.mkdirSync(downloadsDir);//create downloads directory if not exists
  // Click and capture the download reliably
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Excel' }).click(),
  ]);
  //console.log('Suggested filename:', download.suggestedFilename());
  //const tempPath = await download.path();
  //console.log('Temp download path:', tempPath);
  //const filename = download.suggestedFilename() || 'Obsqura Testing.xlsx';
  const savePath = path.join(downloadsDir, download.suggestedFilename());//final path to save the downloaded file
  await download.saveAs(savePath);
  console.log('Saved file to:', savePath);
   // Basic assertion that file was saved
  expect(fs.existsSync(savePath)).toBeTruthy();
  // Now we can use ExcelDemo functions to read/write the Excel file at savePath
  await ExcelDemo.writeExcelFile('Donna Snider','London',savePath,2);

  await page.goto("https://tiiny.host/");
  const [fileChooser] = await Promise.all([
  page.waitForEvent('filechooser'),
  page.getByRole('button', { name: 'Upload file', exact:true }).click(),
  ]);

  await fileChooser.setFiles('/Users/margaretjames/Playwright/downloads/Obsqura Testing.xlsx');
  //await page.pause();
 });
 //write a method to import this excel to a specific site :https://tiiny.host/
