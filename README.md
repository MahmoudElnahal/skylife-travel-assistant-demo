# Saeed, an AI Travel Assistant (concept demo for Sky Life Holidays)

An Arabic-first travel assistant that works on the web, on Telegram (text and voice) and from a request form. It suggests packages, collects the trip details in a natural chat, registers the request and alerts the sales team.

> **Concept demo.** I built this on my own as an idea for Sky Life Holidays. It is not an official website or service of the company. All packages, prices, names and numbers in this repository are samples.

**[Technical portfolio](https://mahmoudelnahal.github.io/tech/)**

## What it does

- **Speaks like the clients:** Emirati Arabic by default, English when the client writes in English.
- **Three ways in, one record:** web chat, Telegram and web form all write to the same sheet and CRM.
- **Voice notes:** a Telegram voice message is transcribed and answered like text.
- **Requests with a reference:** book, change or cancel, and every change stays on the same request.
- **Smart alerts:** the manager gets an email when a client is upset, asks for a person, praises the service, or makes a large booking.

## How it works

```mermaid
flowchart LR
  A[Web chat] --> D
  B[Telegram<br/>text and voice] --> D
  D[AI: reply and<br/>trip details as JSON] --> E[Code: phone, booking,<br/>changes, lead score]
  C[Web form] --> E
  C --> M[(Chat memory)] --> A
  E --> F[Google Sheets:<br/>Leads and Logs]
  E --> G[HubSpot:<br/>contact and deal]
  E --> H[Telegram alert<br/>to sales]
  E --> I[AI: tone of the message] --> J[Email alert<br/>to the manager]
```

| Decision | Who makes it |
|---|---|
| Wording of the reply, reading the message | Language model |
| Is the request complete, the reference number, change or cancel | Code, in [`apply-reply.js`](workflows/code/01-web-chat/apply-reply.js) |
| Phone number format, Arabic digits included | Code, in [`prepare-form-lead.js`](workflows/code/02-website-form/prepare-form-lead.js) |
| Hot, warm or cold lead | Code, from the details collected |
| Which alert to send, and how urgent | Model reads the tone, code picks the alert, in [`build-email.js`](workflows/code/04-email-alerts/build-email.js) |
| Final price, availability and payment | A travel consultant, always |

The assistant answers only from the package list. If a destination is not there, it says so and offers what is.

## What is in the repository

```
workflows/            four n8n workflows, with placeholders for your own accounts
workflows/code/       the code inside each workflow, readable on its own
tests/                9 tests for the booking, phone and alert rules
samples/              column layout of the sheet, with sample rows
```

| Workflow | Nodes | Job |
|---|---|---|
| `01-web-chat` | 31 | Chat page and the assistant |
| `02-website-form` | 14 | Trip request form, handed over to the chat |
| `03-telegram-assistant` | 27 | Telegram bot with voice notes |
| `04-email-alerts` | 6 | Tone check and email alerts |

## Try it

Run the tests (Node 20 or newer):

```bash
node --test "tests/*.test.js"
```

Run it in your own n8n:

1. Create a Google Sheet with the tabs `Packages`, `Leads` and `Logs`, using the headers in `samples/`.
2. Create an n8n data table with the text columns `visitor`, `sid`, `title`, `data`, `contact_id` and `deal_id`.
3. Import the four workflows and choose your own OpenAI, Google Sheets, HubSpot, Telegram and Gmail accounts.
4. In HubSpot, add these contact properties: `travel_destination`, `travel_date`, `travellers_count`, `travel_budget_aed`, `travel_package_id`, `travel_lead_score` and `telegram_chat_id`.
5. Replace the placeholders: `YOUR_GOOGLE_SHEET_ID`, `YOUR_DATA_TABLE_ID`, `YOUR_EMAIL_ALERTS_WORKFLOW_ID`, `YOUR_TELEGRAM_CHAT_ID`, `YOUR_BOT_USERNAME`, `YOUR-N8N-INSTANCE` and `you@example.com`.
6. Publish workflow 4 first, then the others.

No keys, credentials or real client data are stored here.

---

Built by **Mahmoud El Nahal**, AI & Automation Engineer, Dubai · [Portfolio](https://mahmoudelnahal.github.io/tech/) · [LinkedIn](https://www.linkedin.com/in/mahmoud-elnahal-29772a22a/)

Sky Life Holidays and all brand names belong to their owners and are used only to describe the demo.
