# Booking

`Code.gs` receives the booking form. It adds each request to a Google Sheet and emails the school. It runs in the school's Google account, so there is no server to pay for or look after.

## Set it up

Use the Google account that should own the bookings.

1. Create a [new spreadsheet](https://sheets.new) and name it, for example "LA Driving School bookings".
2. Open **Extensions > Apps Script**. Replace everything in the editor with the contents of [`Code.gs`](Code.gs).
3. To send the emails to another address, write it between the quotes of `SEND_TO`. Save.
4. Choose `setup` next to **Run** and run it. Google asks for permission to use the spreadsheet and send email as you. A test email arrives and the "Bookings" sheet appears.
5. Click **Deploy > New deployment**, choose the type **Web app**, set **Execute as** to **Me** and **Who has access** to **Anyone**, and deploy.
6. Copy the web app address, which ends in `/exec`. Opening it should show "Booking is running."
7. Put the address in [`.env`](../.env) as `VITE_BOOKING_URL`, then publish the site with `npm run deploy`.
8. Send one request from the live site and check the sheet and the inbox.

After a change to the script, use **Deploy > Manage deployments**, edit the deployment and choose a new version. A new deployment would get a different address.

## Good to know

- The sheet is the record. The "School emailed" column says "No" if the email could not be sent, for example because the daily limit was used up. A personal Google account can email [100 recipients a day](https://developers.google.com/apps-script/guides/services/quotas).
- Sorting, coloring and adding columns on the right is fine. Leave the first nine columns in place.
- The script takes at most 300 requests in 24 hours. After that the form asks visitors to call.
- The sheet holds names, phone numbers and email addresses. Share it only with people who need it, and delete requests you no longer need.

## Try it without Google

```sh
npm test                                                  # the script against a stand-in for Google
npm run booking                                           # the same stand-in as a local server
VITE_BOOKING_URL=http://localhost:8787 npm run dev        # the site, sending to it
```

The stand-in prints each email instead of sending it.
