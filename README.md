# CMS Comparison Demo – NordicBridge
## Project Overview

The purpose of this project was to evaluate modern CMS platforms suitable for Java, Node.js and React environments and implement a proof-of-concept solution using Strapi CMS.

The project demonstrates content management, backend integration and frontend content delivery using a modern JavaScript technology stack.

The selected CMS for the practical implementation was Strapi.

Reason for selection:

- Open-source MIT license
- Self-hosted deployment
- Easy React integration
- Strong Node.js compatibility
- REST and GraphQL API support
- Browser-based administration interface

---

## Architecture

Project structure:

CMS (Strapi)
↓
Node.js + Express backend
↓
React frontend

The backend retrieves content from Strapi and exposes its own API endpoint to the frontend.

Example:

```txt
GET /api/articles
```

---

## Technologies used

Frontend:

- React
- Vite

Backend:

- Node.js
- Express

CMS:

- Strapi
- SQLite

---

## Project structure

```txt
cms-vertailu-demo/
├── backend/
├── cms/
├── frontend/
├── screenshots/
├── README.md
└── RAPORTTI.md
```

---

## Environment variables

Create:

backend/.env

Example:

```env
CMS_URL=http://localhost:1338
PORT=3000
```

---

## Installation

### 1. Clone repository

```bash
git clone <repository-url>
```

---

### 2. Start CMS

```bash
cd cms
npm install
npm run develop
```

Default:

```txt
http://localhost:1338/admin
```

---

### 3. Start backend

```bash
cd backend
npm install
node server.js
```

Backend runs on:

```txt
http://localhost:3000
```

API endpoint:

```txt
http://localhost:3000/api/articles
```

---

### 4. Start frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```txt
http://localhost:5174
```

---

## CMS setup

Create content types:

Author

Fields:

- Name
- Bio
- Avatar

Article

Fields:

- Title
- Content
- Cover image
- Relation → Author

Publish content after creation.

---

## Demo functionality

Implemented:

- Two content types
- Relation between content types
- REST API
- Backend integration
- React frontend integration
- Content management through CMS
- Media support

---

## Local test content

Author:

```txt
Ari-Matti Ahapainen
Information and Communication Technology engineering student
```

Article:

```txt
NordicBridge launches modern content management platform initiative
```

## Development notes

When starting Strapi for the first time, create an administrator account through:

http://localhost:1338/admin

After login:

1. Create Author content type
2. Create Article content type
3. Add relation: Article → Author
4. Publish content

Public API permissions:

Settings → Users & Permissions → Public

Enable:

- Article → find
- Article → findOne
- Author → find
- Author → findOne


---

## Known limitations

This project uses SQLite and local development configuration.

Production environments would require stronger authentication, environment separation and deployment configuration.

## Screenshots

Screenshots used in the report can be found in:

```txt
screenshots/
```

## Final demo preview

Example output from the completed React + Strapi integration:

![Final demo](screenshots/final-demo-with-avatar.png)

## Test users

Strapi administrator account is created locally during first startup.

No predefined test users are included.

## Learning Outcomes

During this project I learned:

- Headless CMS architecture
- Strapi CMS administration
- REST API integration
- Backend development with Node.js and Express
- Frontend development with React
- Content modeling and data relationships
- Full-stack application architecture
