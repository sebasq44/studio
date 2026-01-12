import type { Application } from './definitions';

export async function fetchApplications(): Promise<Application[]> {
  // This URL should be replaced with the one from your deployed Google Apps Script.
  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz_IWyJAjbGArWwcDoHm27ysFy4L30-1AJcDM2JEMHtAYyXFB0FzBB6Llv4pvRhiECN/exec';
  
  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      // Revalidate the data every hour. You can adjust this value as needed.
      next: { revalidate: 3600 },
      redirect: 'follow',
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Failed to fetch data:", response.status, response.statusText, errorText);
      throw new Error(`Failed to fetch data: ${response.statusText}`);
    }

    // Check if the response is JSON before parsing
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
        const data = await response.json();
        if (data.error) {
          console.error("Error from Apps Script:", data.error);
          throw new Error(`Error from Apps Script: ${data.error}`);
        }
        return data.applications || [];
    } else {
        const text = await response.text();
        console.error("Expected JSON response, but got HTML or other content.", text);
        // This can happen if the Apps Script is not deployed correctly with "Anyone" access.
        throw new Error("Invalid response from server. Please check the Google Apps Script deployment.");
    }
    
  } catch (error) {
    console.error('Error fetching applications:', error);
    // Return sample data on error to prevent breaking the UI completely
    return [
        { id: '1', name: 'CRM (Error)', description: 'Failed to load data from source.', status: 'offline', department: 'Error', link: '#', benefit1: 'N/A', benefit2: 'N/A', benefit3: 'N/A', imageUrl: 'https://picsum.photos/seed/error1/600/400' },
        { id: '2', name: 'ERP (Error)', description: 'Please check the server connection.', status: 'offline', department: 'Error', link: '#', benefit1: 'N/A', benefit2: 'N/A', benefit3: 'N/A', imageUrl: 'https://picsum.photos/seed/error2/600/400' },
    ];
  }
}
