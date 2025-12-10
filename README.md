# HDFC — Trusted Multi-Channel Notification System (Capstone Project)

This project is a simulation of HDFC Bank’s **Trusted Notifications System**, designed to ensure that critical banking messages (OTP, alerts, approvals, security warnings, refunds, etc.) are always delivered securely — even when one or more channels fail.  
The system implements **channel fallback, anti-spoofing, message verification, real-time receiver UI, admin tools, and error simulation**, all inside a fully frontend React + Vite application.

---

## Problem Statement

Traditional SMS-only notifications are unreliable and vulnerable to:

- Delivery failures
- Network issues
- SIM swap fraud & spoofing
- Delayed OTPs
- Lack of message authenticity

**Banks like HDFC require a system that can:**

✔ Send notifications through multiple channels  
✔ Retry delivery using fallback priority (SMS → WhatsApp → Email → Inbox)  
✔ Detect spoofed messages using signature verification  
✔ Improve both reliability and security

---

## Project Goal

**Build a multi-channel trusted notification system for HDFC where OTPs, alerts, and approval messages are sent through secure fallback channels with spoof-protection and message verification.**

---

## What This Project Solves

### 1. **Message Delivery Reliability**

If SMS fails → send through WhatsApp → if that fails → email → if that fails → in-app inbox.

No critical event is ever lost.

### 2. **Anti-Spoofing & User Trust**

Each message is digitally signed.  
Signed = **Verified**  
Unsigned = **Unverified (possible spoofing)**

Helps users distinguish real bank messages from fraud.

### 3. **Channel Analytics and Testing**

You can simulate channel failures:

- Block SMS
- Block WhatsApp
- Block Email
- Block Inbox
- Toggle spoof mode

This shows how the system behaves in real banking scenarios.

### 4. **Event-Based Channel Mapping**

Different events use different channel priorities.

Example:

- OTP prioritizes **SMS first**
- Password change prioritizes **Email first**
- Security alerts may prioritize **In-App Inbox first**

This makes the system realistic and configurable.

---

## Features Implemented

### **Admin Dashboard**

- Select event type (OTP, Transaction Approval, Refund, Security Alert, etc.)
- Automatic event-to-channel priority mapping
- Compose message payload
- Send live notification
- Download logs (console + inbox + errors)
- Clean UI with compact layout

---

### **Retry Engine & Channel Fallback**

The custom retry engine:

1. Tries channels in priority order
2. Automatically retries on failure
3. Stops when a channel succeeds
4. Logs each attempt in real time

---

### **Error Simulation Panel**

Allows simulated bank-side failures:

- Block SMS
- Block WhatsApp
- Block Email
- Block Inbox
- Toggle spoof mode (unsigned messages)

Helpful for testing resilience.

---

### **User Receiver Interface**

Shows messages across tabs:

- **Messages**
- **WhatsApp**
- **Email**
- **HDFC Inbox**

Each notification shows:

- Event name
- Timestamp
- Delivery channel
- Attempts
- Verification badge (Verified / Unverified)

Compact and mobile-style card UI.

---

### **Console Panel**

Real-time logs of:

- Attempts
- Delivery success/failure
- Final status
- Saved inbox entries

Useful for debugging and studying the flow.

---

## Tech Stack

- **React (Vite)** — Fast, modern UI
- **Tailwind CSS** — Clean and responsive design
- **Custom Retry Engine** — Priority-based routing logic
- **Digital Signature Simulation** — Spoof detection
- **Local Storage** — Inbox, logs, and error state persistence

---

## How to Run Locally

```bash
npm install
npm run dev
```
