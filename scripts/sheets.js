/**
 * FeeelBetter.in - Google Sheets Integration
 * Sends order data to a Google Sheet for backup.
 */

// ---------------------------------------------------------
// TODO: PASTE YOUR GOOGLE SCRIPT WEB APP URL HERE
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxfGBs0Lulv4yZn3PdWH7gM5B2Vor4wi404youpKtD2TsX22bNz0Tzy-LzwDsCklecq/exec";
// ---------------------------------------------------------

async function submitToGoogleSheet(orderData) {
    if (WEB_APP_URL === "https://script.google.com/macros/s/AKfycbxfGBs0Lulv4yZn3PdWH7gM5B2Vor4wi404youpKtD2TsX22bNz0Tzy-LzwDsCklecq/exec" || !WEB_APP_URL) {
        console.warn("Google Sheet URL not configured.");
        return;
    }

    try {
        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            mode: 'no-cors', // Important for Google Scripts
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });

        console.log("Order sent to Sheets backup.");
    } catch (error) {
        console.error("Error sending to Sheets:", error);
        // We don't block the user flow if backup fails
    }
}
