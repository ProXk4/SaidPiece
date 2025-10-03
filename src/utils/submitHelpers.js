// Simple helper examples for calling the deployed Google Apps Script or Formspree.
// Usage: fetch the endpoint URLs from environment variables (REACT_APP_FORMSPREE_ENDPOINT, REACT_APP_SHEETS_ENDPOINT)
export async function postToFormspree(endpoint, data){
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {'Accept':'application/json','Content-Type':'application/json'},
    body: JSON.stringify(data)
  });
  return res.ok;
}

export async function postToSheets(endpoint, data){
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  });
  return res.ok;
}
