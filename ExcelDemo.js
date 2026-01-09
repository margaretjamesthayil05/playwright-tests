const excelJs = require('exceljs');
const { read } = require('fs');
async function readExcelFile(workSheet,searchValue){
// const workBook = new excelJs.Workbook();
// await workBook.xlsx.readFile("/Users/margaretjames/Downloads/Obsqura Testing.xlsx");
// const workSheet = workBook.getWorksheet('Sheet1');
let output ={row:-1,col:-1};
workSheet.eachRow((row,rownumber)=>{
row.eachCell((cell,columnumber)=>{
   // console.log(cell.value);
   if(cell.value === searchValue){
    output.row=rownumber;
    output.col=columnumber;
    //console.log(`row number is ${rownumber} and column number is ${columnumber} with value ${cell.value}`); 
   }
     });
  });
    return output;
};
//readExcelFile();
async function writeExcelFile(searchValue,replaceValue,filePath,change){
    const workBook = new excelJs.Workbook();
    await workBook.xlsx.readFile(filePath);
    const workSheet = workBook.getWorksheet('Sheet1');
    const output = await readExcelFile(workSheet,searchValue);
    const cell = workSheet.getCell(output.row,output.col+change);
    cell.value = replaceValue;
    await workBook.xlsx.writeFile(filePath);
};
exports.readExcelFile = readExcelFile;
exports.writeExcelFile = writeExcelFile;
//writeExcelFile('Gavin Joyce','London',"/Users/margaretjames/Downloads/Obsqura Testing.xlsx",2);