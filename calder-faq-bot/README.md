# Calder AI/ML Internship - FAQ Chatbot System

## Objective

A lightweight chatbot API designed to respond to user queries based on a predefined dataset of frequently asked questions, built for the Calder AI/ML Internship project.

## Features

- **Structured FAQ Dataset:** Maintains questions, keyword mappings, and answers in JSON format.
- **Retrieval Mechanism:** Utilizes a token-based keyword intersection algorithm to find the highest-scoring match.
- **Fallback Handling:** Gracefully handles unrecognized queries with a default response.
- **RESTful API:** Built with Express.js for easy frontend integration.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Data Storage:** JSON

## Setup Instructions

1. Clone the repository:
   `git clone [your-repo-link]`
2. Navigate to the directory:
   `cd calder-faq-bot`
3. Install dependencies:
   `npm install`
4. Start the server:
   `node server.js`

## API Usage

**Endpoint:** `POST /api/chat`
**Headers:** `Content-Type: application/json`
**Body:**

```json
{
  "query": "What is the mission of Calder?"
}
```
