import { NextResponse } from 'next/server'

const GOOGLE_SHEETS_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbyByRDlEuCEOQ_9mYwo0iRrPYinMZrSbI-ZFkk6mEtk5FeT_VG4vrj6wIx6CorM7xls7w/exec'

function isSuccessfulScriptResponse(
  value: unknown
): value is { success: true; emailSent?: boolean } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'success' in value &&
    value.success === true &&
    (!('emailSent' in value) || typeof value.emailSent === 'boolean')
  )
}

function getScriptError(value: unknown) {
  if (
    typeof value === 'object' &&
    value !== null &&
    'error' in value &&
    typeof value.error === 'string'
  ) {
    return value.error
  }

  return null
}

export async function POST(request: Request) {
  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form submission.' }, { status: 400 })
  }

  const name = formData.get('Name')
  const email = formData.get('Email')
  const message = formData.get('Message')

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof email !== 'string' ||
    !email.trim() ||
    typeof message !== 'string' ||
    !message.trim()
  ) {
    return NextResponse.json({ error: 'Name, Email, and Message are required.' }, { status: 400 })
  }

  const sheetFormData = new URLSearchParams({
    Name: name,
    Email: email,
    Message: message,
  })

  try {
    const response = await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: 'POST',
      body: sheetFormData,
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error(`Google Sheets submission failed with status ${response.status}`)
      return NextResponse.json(
        {
          error: `Google Apps Script returned HTTP ${response.status}. Check that the web app deployment is accessible and up to date.`,
        },
        { status: 502 }
      )
    }

    const responseBody = await response.text()
    let scriptResult: unknown

    try {
      scriptResult = JSON.parse(responseBody)
    } catch {
      console.error(
        'Google Apps Script did not return JSON. Content type:',
        response.headers.get('content-type')
      )
      return NextResponse.json(
        {
          error: 'Google Apps Script did not return a save confirmation. Deploy the latest Code.gs as a web app.',
        },
        { status: 502 }
      )
    }

    if (!isSuccessfulScriptResponse(scriptResult)) {
      const scriptError = getScriptError(scriptResult)
      console.error('Google Apps Script reported that the save was unsuccessful:', scriptError)
      return NextResponse.json(
        { error: scriptError || 'Google Apps Script reported that the save failed.' },
        { status: 502 }
      )
    }

    return NextResponse.json({
      success: true,
      emailSent: scriptResult.emailSent === true,
    })
  } catch (error) {
    console.error('Google Sheets submission failed:', error)
    return NextResponse.json({ error: 'The contact service is unavailable.' }, { status: 502 })
  }
}
