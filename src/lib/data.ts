import type { Application } from './definitions';

export async function fetchApplications(): Promise<Application[]> {
  // This URL should be replaced with the one from your deployed Google Apps Script.
  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzoxWYE58RTJ-WzFEwqA8ik4NX2ZnxhpW6gFYjcoDxtK1cBC5wAVhZxDoxM9cjKSQbh/exec';
  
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
    // Return an empty array or sample data on error to prevent breaking the UI
    return [];
  }
}
