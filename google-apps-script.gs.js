/**
 * Empaques Belén HQ - Google Apps Script
 *
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Go to Extensions > Apps Script.
 * 3. Copy and paste all the code from this file into the `Code.gs` file in the Apps Script editor, replacing any existing content.
 * 4. Make sure your sheet has a tab named 'Aplicaciones'. If it doesn't exist, this script will create it with sample data on the first run.
 * 5. The first row of the 'Aplicaciones' sheet must contain the following headers exactly:
 *    id, name, description, status, department, link, benefit1, benefit2, benefit3, imageUrl
 * 6. Each subsequent row should represent one application with its corresponding data.
 * 7. To deploy:
 *    a. Click the 'Deploy' button in the top right.
 *    b. Select 'New deployment'.
 *    c. For 'Select type', choose 'Web app'.
 *    d. In 'Description', you can write "API for Empaques Belen HQ".
 *    e. For 'Execute as', select 'Me'.
 *    f. For 'Who has access', select 'Anyone'. This is crucial for the web app to be able to fetch the data.
 *    g. Click 'Deploy'.
 *    h. Authorize the script when prompted.
 *    i. Copy the 'Web app URL' provided. The existing URL in the project is already this one, but if you re-deploy, you get a new one.
 */

function doGet(e) {
  const SPREADSHEET_ID = '1_GD9oOiONcOrFVOVH64C8T4rQ0NeOy35GVo4dgnUaAo';
  const SHEET_NAME = 'Aplicaciones';
  const HEADERS = ["id", "name", "description", "status", "department", "link", "benefit1", "benefit2", "benefit3", "imageUrl"];

  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.appendRow([
        "crm-ventas", "CRM de Ventas", "Sistema para la gestión de clientes y seguimiento de ventas.", "online", "Ventas", "https://example.com/crm", "Centraliza la información de clientes.", "Optimiza el seguimiento de oportunidades.", "Mejora la colaboración del equipo de ventas.", "https://picsum.photos/seed/crm/600/400"
      ]);
      sheet.appendRow([
        "erp-produccion", "ERP de Producción", "Planificación de recursos empresariales para el área de producción.", "maintenance", "Producción", "https://example.com/erp", "Automatiza la planificación de la producción.", "Ofrece visibilidad en tiempo real del inventario.", "Reduce los tiempos de ciclo de producción.", "https://picsum.photos/seed/erp/600/400"
      ]);
      sheet.appendRow([
        "logistica-despachos", "Logística y Despachos", "Plataforma para coordinar y rastrear los despachos.", "testing", "Logística", "https://example.com/logistics", "Mejora la eficiencia en la entrega de pedidos.", "Proporciona seguimiento en tiempo real a los clientes.", "Reduce errores en el proceso de despacho.", "https://picsum.photos/seed/logistics/600/400"
      ]);
       sheet.appendRow([
        "portal-rh", "Portal de Recursos Humanos", "Portal de autoservicio para empleados.", "offline", "Administración", "https://example.com/hr", "Facilita la gestión de vacaciones y permisos.", "Centraliza los recibos de sueldo y documentos.", "Mejora la comunicación interna.", "https://picsum.photos/seed/hr/600/400"
      ]);
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data.shift();
    
    const applications = data.map(row => {
      const app = {};
      headers.forEach((header, index) => {
        app[header.trim()] = row[index];
      });
      return app;
    });
    
    const response = { applications };

    return ContentService
      .createTextOutput(JSON.stringify(response))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log(error);
    return ContentService
      .createTextOutput(JSON.stringify({ error: error.message, stack: error.stack }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
