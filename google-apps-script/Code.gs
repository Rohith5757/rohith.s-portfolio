const SPREADSHEET_ID = ''
const SHEET_NAME = ''
const NOTIFICATION_EMAIL = 'rohithyadav5755@gmail.com'

function authorizeEmailNotifications() {
  MailApp.getRemainingDailyQuota()
}

function doPost(e) {
  const lock = LockService.getScriptLock()

  try {
    lock.waitLock(10000)

    const params = e && e.parameter ? e.parameter : {}
    const name = String(params.Name || '').trim()
    const email = String(params.Email || '').trim()
    const message = String(params.Message || '').trim()

    if (!name || !email || !message) {
      return jsonResponse_({ success: false, error: 'Name, Email, and Message are required.' })
    }

    const spreadsheet = SPREADSHEET_ID
      ? SpreadsheetApp.openById(SPREADSHEET_ID)
      : SpreadsheetApp.getActiveSpreadsheet()

    if (!spreadsheet) {
      return jsonResponse_({ success: false, error: 'Spreadsheet is not configured.' })
    }

    const sheet = SHEET_NAME
      ? spreadsheet.getSheetByName(SHEET_NAME)
      : spreadsheet.getSheets()[0]

    if (!sheet) {
      return jsonResponse_({ success: false, error: 'Target sheet was not found.' })
    }

    let headers =
      sheet.getLastRow() === 0
        ? []
        : sheet.getRange(1, 1, 1, sheet.getLastColumn()).getDisplayValues()[0]

    if (headers.length === 0) {
      headers = ['Date', 'Name', 'Email', 'Message']
    } else {
      if (!headers.some((header) => String(header).trim().toLowerCase() === 'date')) {
        headers.push('Date')
      }

      ;['Name', 'Email', 'Message'].forEach((header) => {
        if (!headers.includes(header)) headers.push(header)
      })
    }

    sheet.getRange(1, 1, 1, headers.length).setValues([headers])

    const row = new Array(headers.length).fill('')
    const dateColumn = headers.findIndex(
      (header) => String(header).trim().toLowerCase() === 'date'
    )
    row[dateColumn] = new Date()
    row[headers.indexOf('Name')] = name
    row[headers.indexOf('Email')] = email
    row[headers.indexOf('Message')] = message

    sheet.appendRow(row)
    SpreadsheetApp.flush()

    const savedRow = sheet.getLastRow()
    lock.releaseLock()

    try {
      const safeName = name.replace(/[\r\n]+/g, ' ')
      MailApp.sendEmail({
        to: NOTIFICATION_EMAIL,
        replyTo: email,
        subject: 'New portfolio inquiry from ' + safeName,
        body:
          'A new contact form submission was received.\n\n' +
          'Name: ' + name + '\n' +
          'Email: ' + email + '\n' +
          'Message:\n' + message,
      })

      return jsonResponse_({ success: true, emailSent: true, row: savedRow })
    } catch (emailError) {
      console.error('Contact email notification failed:', emailError)
      return jsonResponse_({ success: true, emailSent: false, row: savedRow })
    }
  } catch (error) {
    console.error('Contact submission failed:', error)
    return jsonResponse_({ success: false, emailSent: false, error: 'Unable to save the submission.' })
  } finally {
    if (lock.hasLock()) lock.releaseLock()
  }
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON)
}
