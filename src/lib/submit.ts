import { wedding } from '../config';

/** Saves a row to the Google Sheet. Throws unless the script confirms the save. */
export async function submitToSheet(sheet: 'RSVP' | 'Wishes', fields: Record<string, string>) {
  if (!wedding.scriptUrl) {
    throw new Error('scriptUrl is not set in src/config.ts');
  }
  const response = await fetch(wedding.scriptUrl, {
    method: 'POST',
    body: new URLSearchParams({ sheet, ...fields }),
  });
  const data = await response.json();
  if (data.result !== 'success') {
    throw new Error(data.error || 'The sheet did not accept the submission');
  }
}
