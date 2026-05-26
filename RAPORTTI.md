# CMS Comparison and Demo Project

## 1. Use case and requirements

The purpose of this project was to evaluate content management systems that could be integrated into a React frontend and Java or Node.js backend environment.

The example use case was based on a NordicBridge-type development project. The system should support managing articles, news content and media files through a browser-based administration interface. Published content should be available through APIs and displayed in a React application.

Main requirements:

- React-based frontend
- Java or Node.js backend support
- API-based content delivery
- Self-hosting capability
- Open-source solutions preferred
- Easy deployment and maintenance
- Good editor experience for content creators

The backend may also handle authentication, caching and business logic separately from the CMS.

---

## 2. CMS solutions

### Strapi

Strapi is a headless CMS built with Node.js. It provides an administration panel and allows content to be managed through a browser. Content can be delivered through REST or GraphQL APIs.

Technology:

- Node.js
- JavaScript / TypeScript

License:

- MIT

Integration:

- React through APIs
- Node.js ecosystem support
- Works with Express, Next.js and NestJS

Interfaces:

- REST
- GraphQL
- Webhooks

Based on testing during this project, Strapi was straightforward to set up and content modeling was easy to understand.

---

### Payload CMS

Payload CMS is a TypeScript-based CMS designed mainly for modern JavaScript applications.

Technology:

- Node.js
- TypeScript

License:

- MIT

Interfaces:

- REST
- GraphQL

Based on documentation and examples, Payload seems suitable especially for projects where TypeScript is already heavily used.

---

### Keystone

Keystone combines CMS functionality and application development tools.

Technology:

- Node.js
- TypeScript

License:

- MIT

Interfaces:

- GraphQL

Keystone seems more developer-oriented compared with Strapi and may require more technical knowledge.

---

### Directus

Directus automatically creates APIs on top of existing databases.

Technology:

- Node.js

Interfaces:

- REST
- GraphQL
- WebSockets

Directus could be useful in projects where an existing SQL database already exists.

---

### CrafterCMS

CrafterCMS is Java-based and designed mainly for enterprise environments.

Technology:

- Java

License:

- Open-source with enterprise editions

Interfaces:

- REST
- GraphQL

This option appears suitable for larger Java ecosystems.

---

### Decap CMS

Decap CMS uses a Git-based workflow.

Technology:

- Git
- JavaScript

License:

- MIT

Interfaces:

- Git integrations

Decap seems useful for static websites and blogs but less suitable for dynamic systems.

---

## 3. Comparison table

| CMS | Technology | License | React | Node.js | Java | APIs | Self-hosted |
|------|------------|----------|--------|----------|-------|------|--------------|
| Strapi | Node.js | MIT | Excellent | Excellent | Moderate | REST, GraphQL | Yes |
| Payload | Node.js / TypeScript | MIT | Excellent | Excellent | Limited | REST, GraphQL | Yes |
| Keystone | Node.js / TypeScript | MIT | Good | Excellent | Limited | GraphQL | Yes |
| Directus | Node.js | GPLv3 | Good | Good | Moderate | REST, GraphQL | Yes |
| CrafterCMS | Java | Open source + Enterprise | Good | Limited | Excellent | REST, GraphQL | Yes |
| Decap CMS | Git-based | MIT | Moderate | Limited | Weak | Git integrations | Yes |

---

## 4. CMS scoring

Scoring scale:

1 = Weak  
2 = Fair  
3 = Moderate  
4 = Good  
5 = Excellent

| CMS | License | Integration | APIs | Content features | Deployment | Security | Documentation | Cost | Total |
|------|----------|-------------|------|-------------------|-------------|----------|---------------|------|-------|
| Strapi | 5 | 5 | 5 | 5 | 4 | 4 | 5 | 5 | 38 |
| Payload | 5 | 5 | 5 | 4 | 4 | 4 | 4 | 5 | 36 |
| Keystone | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 34 |
| Directus | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | 33 |
| CrafterCMS | 4 | 3 | 4 | 5 | 3 | 4 | 4 | 3 | 30 |
| Decap CMS | 5 | 2 | 2 | 2 | 5 | 3 | 4 | 5 | 28 |

Strapi received the highest score because practical testing showed easy setup, good documentation and smooth integration with React and Node.js.

Score justification:

Strapi received the highest score because practical testing showed strong React and Node.js integration, easy setup process and good documentation.

Payload CMS scored highly because of its TypeScript support and modern architecture, but it has a smaller ecosystem.

Keystone scored slightly lower because it appears more developer-oriented and may require additional technical knowledge.

Directus provides strong API functionality but licensing considerations may require attention.

CrafterCMS performed well in Java environments but deployment complexity reduced its overall score.

Decap CMS received the lowest score because its Git-based workflow and limited dynamic content support did not fit the selected use case particularly well.

## 5. Risks and licensing

Different CMS platforms introduce different risks.

Directus licensing may require additional consideration in some environments. CrafterCMS deployment may be more complicated due to its enterprise focus.

Decap CMS was not selected because its Git-based approach seemed less suitable for API-first content systems.

Open-source solutions were prioritized because they reduce dependency on vendor-specific platforms and provide more deployment flexibility.

---

## 6. Recommendation

After comparing different alternatives and building a practical demo, Strapi was selected as the recommended CMS.

Reasons:

- MIT license
- Good documentation
- Self-hosted
- Easy React integration
- Content modeling support
- Media management
- Browser-based administration interface

During practical testing, Strapi felt easier to configure than expected. Creating content models and relationships required only a small amount of setup, and the administration interface was relatively easy to understand even without previous Strapi experience.

The administration interface also made it easier to understand how content structures and relationships work in a headless CMS environment.

---

## 7. Demo implementation

The demo was implemented using:

- Strapi CMS
- Express backend
- React + Vite frontend

Implemented functionality:

- Author content type
- Article content type
- Relation between Author and Article
- Content publishing
- API access
- React frontend displaying CMS content

Architecture:

Strapi CMS

↓

Express backend

↓

React frontend

During implementation a port conflict issue occurred because another application was already using the default port. The issue was solved by changing Strapi to another port and updating backend settings.

After this, content retrieval worked correctly through the full stack.

After creating the content models and relationships, content retrieval through API endpoints worked better than expected. The integration between Strapi, Express and React was relatively straightforward once the initial configuration issues were solved.

---

## 8. Screenshots

### React frontend

![React frontend](screenshots/react-frontend-demo.png)

### Strapi Article schema

![Article schema](screenshots/strapi-article-schema.png)

### Strapi Author schema

![Author schema](screenshots/strapi-author-schema.png)

### Content Manager Article

![Article content](screenshots/content-manager-article.png)

### Content Manager Author

![Author content](screenshots/content-manager-author.png)

### API response

![API response](screenshots/strapi-api-response.png)

### Final React demo with author avatar

![Final React demo with avatar](screenshots/final-demo-with-avatar.png)

---

## Final thoughts

Based on this comparison and practical implementation, a headless CMS approach appears suitable for projects where content needs to be reused across multiple systems and interfaces.

Practical testing was useful because technical documentation alone did not always reveal setup challenges that appeared during implementation.

This project also demonstrated that practical implementation gives a better understanding than documentation alone. Some issues, such as port conflicts and local configuration problems, only became visible during actual development work.

## 9. Sources

- https://strapi.io
- https://payloadcms.com
- https://keystonejs.com
- https://directus.io
- https://craftercms.com
- https://decapcms.org