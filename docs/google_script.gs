function doPost(e){
  try{
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.openById('YOUR_SHEET_ID').getSheetByName('Sheet1');
    sheet.appendRow([new Date(), data.name || '', data.email || '', data.message || '']);
    return ContentService.createTextOutput(JSON.stringify({result:'success'})).setMimeType(ContentService.MimeType.JSON);
  }catch(err){
    return ContentService.createTextOutput(JSON.stringify({result:'error', error: err.message})).setMimeType(ContentService.MimeType.JSON);
  }
}