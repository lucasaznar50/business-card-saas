# Email Configuration Guide

The Business Card Manager automatically sends introduction emails when a business card with an email address is saved. This guide explains how to configure the email service.

## Quick Setup Options

### Option 1: SendGrid (Recommended for Production)

1. Sign up for a SendGrid account at https://sendgrid.com
2. Create an API key in SendGrid dashboard
3. Add to your `.env` file:

```env
SENDGRID_API_KEY="your-sendgrid-api-key-here"
SENDGRID_FROM_EMAIL="noreply@yourdomain.com"
```

### Option 2: Mailgun

1. Sign up for a Mailgun account at https://www.mailgun.com
2. Get your API key and domain from Mailgun dashboard
3. Add to your `.env` file:

```env
MAILGUN_API_KEY="your-mailgun-api-key"
MAILGUN_DOMAIN="your-mailgun-domain.com"
MAILGUN_USER="postmaster@your-mailgun-domain.com"
MAILGUN_FROM_EMAIL="noreply@yourdomain.com"
```

### Option 3: Gmail SMTP (For Development/Testing)

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Add to your `.env` file:

```env
GMAIL_USER="your-email@gmail.com"
GMAIL_APP_PASSWORD="your-16-character-app-password"
```

### Option 4: Custom SMTP Server

```env
SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your-smtp-username"
SMTP_PASS="your-smtp-password"
SMTP_FROM_EMAIL="noreply@yourdomain.com"
```

## How It Works

1. **When a card is saved** with an email address, the system automatically:
   - Sends an introduction email to the card's email address
   - Uses the logged-in user's name and email as sender/reply-to
   - Logs the email attempt in the database

2. **Email Content**:
   - Subject: "Adding you to my contacts"
   - Body: "Hello, I'm adding your business card to my contacts. Great to meet you!"
   - From: "{UserName} <no-reply@ourapp.com>" (or configured from address)
   - Reply-To: User's actual email address

3. **Email Logging**:
   - All email attempts are logged in the `EmailLog` table
   - Status: 'sent' or 'failed'
   - Error messages are stored if sending fails
   - Card creation succeeds even if email fails

## Frontend Behavior

- Shows "📧 Sending introduction email..." while email is being sent
- Displays success message: "✅ Email sent successfully!"
- Shows warning if email fails: "⚠️ Email not sent: [error message]"
- Card is always saved regardless of email status

## Testing Without Email Service

If no email service is configured:
- Cards will still be saved successfully
- Email attempts will be logged as 'failed' with error "Email service not configured"
- Frontend will show appropriate warning message

## Production Considerations

- **SendGrid** or **Mailgun** are recommended for production
- Set up proper domain authentication (SPF, DKIM records)
- Monitor email logs for delivery issues
- Consider rate limiting for high-volume usage
- Use environment variables, never commit API keys to git

