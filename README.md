# BairroServices – Local Services & Business Marketplace

![BairroServices](https://bairroservices.com/images/WhatsApp%20Image%202026-10-29%20at%206.40.50%20PM.jpeg)

**BairroServices** is a full-stack web application designed to connect customers with local professionals and small businesses in their neighborhoods.

The platform provides a digital space where local businesses can showcase products, professionals can present their services, and customers can discover services and businesses more easily.

The project was developed to support neighborhood commerce, improve local visibility, and make it easier for small businesses to establish an online presence.

**Live Website:** https://bairroservices.com  
**Backend API:** https://api.bairroservices.com  
**Frontend Repository:** https://github.com/saheedev123/BairroService  
**Backend Repository:** https://github.com/saheedev123/BairroServices-backend

---

## Table of Contents

- [Project Overview](#project-overview)
- [Main Objectives](#main-objectives)
- [Features](#features)
- [User Roles](#user-roles)
- [Technologies Used](#technologies-used)
- [System Architecture](#system-architecture)
- [Database](#database)
- [Image Storage](#image-storage)
- [Payment Integration](#payment-integration)
- [Email Verification](#email-verification)
- [API and Backend](#api-and-backend)
- [Deployment](#deployment)
- [Installation and Local Setup](#installation-and-local-setup)
- [Environment Variables](#environment-variables)
- [Security](#security)
- [Future Improvements](#future-improvements)
- [What I Learned](#what-i-learned)
- [Author](#author)

---

## Project Overview

BairroServices was created to address a common challenge faced by neighborhood businesses and independent professionals: getting discovered by potential customers.

Many small businesses offer valuable products and services but lack an accessible digital platform to promote what they do.

BairroServices provides a centralized marketplace where users can:

- Discover local businesses.
- Find independent professionals.
- Explore products and services.
- View business and professional profiles.
- Promote products through paid advertising placements.
- Interact with local businesses and professionals.

The platform is designed with a focus on accessibility, usability, and supporting local economic activity.

## Main Objectives

1. Connect customers with nearby businesses and professionals.
2. Help small businesses improve their online visibility.
3. Give independent professionals a digital presence.
4. Provide businesses with product management and promotional tools.
5. Build a scalable full-stack application using modern web technologies.
6. Integrate secure online payment processing.

---

## Features

### 1. User Authentication and Registration

- User registration and login.
- Role-based registration for customers, professionals, and business owners.
- JWT-based authentication.
- Protected backend routes.
- Email verification during registration.
- Account-specific dashboards.

### 2. Customer Features

- Discover local businesses.
- Search for professionals.
- Explore available products and services.
- View business and professional profiles.
- Access relevant neighborhood information.
- Interact with the local marketplace.

### 3. Professional Profiles

Professionals can create and manage profiles containing information such as:

- Name and professional information.
- Profession or service category.
- Neighborhood.
- Profile description.
- Profile photo.
- Contact and other relevant information.

### 4. Small Business Dashboard

Business owners have access to a dashboard where they can:

- Manage business information.
- Update business profiles.
- Upload business logos and cover images.
- Add products.
- Edit existing products.
- Delete products.
- Manage product descriptions and prices.
- Select products for paid promotion.

### 5. Product Management

The platform supports product management operations:

- Create products.
- Retrieve products from the backend.
- Update product information.
- Delete products.
- Store product information in PostgreSQL.
- Store product images using Cloudinary.

### 6. Promoted Products

BairroServices includes a paid product promotion feature that allows businesses to increase the visibility of selected products.

Promotion options:

| Duration |   Price |
| -------- | ------: |
| 7 days   | R$19.90 |
| 15 days  | R$39.90 |
| 30 days  | R$78.90 |

Promoted products are intended to appear in the homepage section:

**Produtos em destaque**

The promotion system includes:

- Promotion checkout creation.
- Server-side price enforcement.
- Product and business association.
- Promotion duration management.
- Payment status tracking.
- Automatic expiration logic.
- Public featured-products endpoint.

### 7. Reviews and Ratings

The platform includes review functionality to support customer feedback and help users learn more about local businesses and professionals.

### 8. Responsive Interface

The frontend is designed to support desktop and mobile browsing, making the marketplace accessible across different screen sizes.

---

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript
- Responsive web design
- Fetch API
- GitHub Pages

### Backend

- Node.js
- Express.js
- JavaScript
- REST API architecture
- JWT authentication
- Multer for file uploads

### Database

- PostgreSQL
- SQL queries
- Relational database design
- Foreign key relationships
- Data persistence

### Image Storage

- Cloudinary

Cloudinary is used to store uploaded images, including product images and business profile assets, rather than relying on temporary local server storage.

### Payment Processing

- Asaas API
- Pix
- Credit card
- Checkout integration
- Webhook notifications

### Email Services

- Resend
- Email verification
- DNS domain authentication

### Deployment and Development Tools

- Git
- GitHub
- Visual Studio Code
- Render
- GitHub Pages
- Namecheap

---

## System Architecture

BairroServices follows a frontend/backend architecture.

The frontend communicates with the backend through HTTP requests to REST API endpoints.

The backend processes requests, validates authentication, interacts with PostgreSQL, manages image uploads, and communicates with external services such as Asaas and Resend.

### Application Flow

```text
                 CUSTOMER / BUSINESS / PROFESSIONAL
                               |
                               |
                               v
                    BAIRROSERVICES FRONTEND
                       HTML / CSS / JS
                               |
                               |
                         Fetch API
                               |
                               v
                       EXPRESS BACKEND
                         Node.js API
                               |
             +-----------------+------------------+
             |                 |                  |
             v                 v                  v
        PostgreSQL         Cloudinary          Resend
        Database          Image Storage      Email Service
             |
             |
             v
       USER / PRODUCT /
       PROMOTION DATA

                               |
                               v
                         ASAAS API
                       Pix / Credit Card
                               |
                               |
                               v
                       ASAAS WEBHOOK
                               |
                               v
                     BAIRROSERVICES API
                     Payment Event Handling
```

### Frontend and Backend Communication

The frontend sends requests to the backend using JavaScript's Fetch API.

For authenticated operations, the application sends a JWT token in the Authorization header.

Example:

```javascript
fetch(`${BACKEND_URL}/api/business/products`, {
  method: 'GET',
  headers: {
    Authorization: `Bearer ${token}`,
  },
})
```

The backend validates the request, processes the operation, communicates with the database when necessary, and returns a JSON response.

---

## Database

BairroServices uses PostgreSQL for persistent application data.

Important database entities include:

### Users

Stores account information and user-related data.

### Products

Stores product information, including:

- Product ID.
- Business owner ID.
- Business name.
- Product name.
- Category.
- Price.
- Description.
- Image URL.
- Creation and update timestamps.

### Product Promotions

Stores promotion information, including:

- Promotion ID.
- Product ID.
- Business owner ID.
- Promotion duration.
- Payment amount.
- Payment status.
- Asaas checkout ID.
- Checkout URL.
- Expiration information.

The database uses relationships and foreign keys to maintain data integrity between users, products, and promotions.

---

## Image Storage

BairroServices uses Cloudinary for image storage.

Uploaded images include:

- Product images.
- Business logos.
- Business cover images.

Image URLs are stored in the database and used by the frontend to display the corresponding images.

This approach separates image storage from the backend application server.

---

## Payment Integration

BairroServices integrates with the Asaas payment platform.

The integration allows business owners to create paid product promotion checkouts.

### Supported Payment Methods

- Pix
- Credit card

### Checkout Process

1. A business owner selects a product.
2. The owner chooses a promotion duration.
3. The frontend sends the product ID and selected duration to the backend.
4. The backend validates the authenticated business owner.
5. The backend calculates the correct promotion price.
6. The backend creates a promotion record.
7. The backend requests an Asaas checkout.
8. Asaas returns the checkout information.
9. The business owner is redirected to the payment checkout.

### Promotion Pricing

Promotion prices are enforced on the backend to prevent users from changing payment amounts through browser-side modifications.

### Payment Webhooks

BairroServices has a production webhook endpoint:

```text
https://api.bairroservices.com/api/webhooks/asaas
```

The webhook is designed to receive payment-related checkout events from Asaas.

Relevant events include:

- CHECKOUT_CREATED
- CHECKOUT_PAID
- CHECKOUT_CANCELED
- CHECKOUT_EXPIRED

Webhook authentication is handled using a configured authentication token.

The backend uses payment event information to update promotion payment records and support the promotion activation process.

**Payment testing status:** Production checkout creation and Pix code generation have been tested successfully. Full real-payment confirmation and automatic promotion activation remain subject to final end-to-end verification.

---

## Email Verification

BairroServices integrates with Resend for email delivery.

The registration and verification workflow includes:

1. A user registers an account.
2. The backend validates registration information.
3. An email verification token is generated.
4. A verification link is sent to the user's email.
5. The user opens the verification link.
6. The backend validates the token and updates the account verification status.

Verification links use the BairroServices domain.

---

## API and Backend

The backend is built using Node.js and Express.js.

It provides REST API endpoints for:

- Authentication.
- User registration and login.
- Email verification.
- Business management.
- Professional profiles.
- Product management.
- Product promotions.
- Featured products.
- Reviews.
- Payment webhook processing.

The backend also handles authentication, validation, database operations, file uploads, and external service integrations.

### Backend Health Check

The API provides a status endpoint:

```text
GET https://api.bairroservices.com/api/status
```

Expected response:

```text
BairroServices backend is running! success
```

---

## Deployment

BairroServices uses separate deployment environments for the frontend and backend.

| Component          | Platform     |
| ------------------ | ------------ |
| Frontend           | GitHub Pages |
| Backend API        | Render       |
| Database           | PostgreSQL   |
| Image Storage      | Cloudinary   |
| Domain             | Namecheap    |
| Email Delivery     | Resend       |
| Payment Processing | Asaas        |

### Live Application

https://bairroservices.com

### Backend API

https://api.bairroservices.com

---

## Installation and Local Setup

To run the project locally, you need:

- Node.js
- npm
- PostgreSQL
- Git
- A code editor such as Visual Studio Code

### 1. Clone the Frontend Repository

```bash
git clone https://github.com/saheedev123/BairroService.git
```

Navigate into the project:

```bash
cd BairroService
```

Open the folder in Visual Studio Code:

```bash
code .
```

### 2. Clone the Backend Repository

Open another terminal:

```bash
git clone https://github.com/saheedev123/BairroServices-backend.git
```

Navigate into the backend folder:

```bash
cd BairroServices-backend
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory and configure the required environment variables.

See the environment variable section below.

### 5. Configure PostgreSQL

Create or configure a PostgreSQL database and provide its connection string in the backend environment.

Ensure that the required database tables and migrations are applied.

### 6. Start the Backend

Use the start command defined in the backend `package.json`.

For example:

```bash
npm start
```

### 7. Run the Frontend

Open the frontend project using Visual Studio Code and launch the appropriate HTML page using a local development server.

Make sure the frontend API configuration points to your local backend when testing locally.

---

## Environment Variables

The backend depends on environment variables for database access, authentication, email delivery, image storage, and payment integration.

Typical configuration includes:

```env
PORT=3000

DATABASE_URL

JWT_SECRET

ASAAS_API_KEY

ASAAS_BASE_URL

ASAAS_WEBHOOK_TOKEN

EMAIL_FROM

CLOUDINARY_CLOUD_NAME

CLOUDINARY_API_KEY

CLOUDINARY_API_SECRET
```

## Security

Security considerations implemented in the application include:

- JWT-based authentication.
- Protected backend routes.
- Role-based access control.
- Server-side promotion price validation.
- Ownership checks when managing products.
- Webhook authentication.
- Environment-based secret management.
- Email verification.
- Database relationships and constraints.

---

## Future Improvements

Potential future improvements include:

- Complete end-to-end production payment testing.
- Further improvements to customer and business notifications.
- Additional business analytics.
- More marketplace discovery features.
- Further performance and accessibility improvements.
- Additional automated testing.

---

## What I Learned

Developing BairroServices has been an important practical experience in full-stack web development.

Throughout the project, I gained hands-on experience with:

- Building frontend interfaces using HTML, CSS, and JavaScript.
- Connecting frontend applications to backend REST APIs.
- Developing backend services with Node.js and Express.js.
- Designing and managing relational databases with PostgreSQL.
- Implementing authentication and protected routes.
- Managing file uploads and cloud image storage.
- Integrating third-party APIs.
- Implementing Pix and credit-card checkout workflows.
- Configuring payment webhooks.
- Deploying applications using GitHub Pages and Render.
- Debugging real-world application and integration problems.
- Using Git and GitHub for version control.

The project helped me understand how different technologies work together to build and maintain a complete web application.

---

## Author

**Saheed Omotayo Oluwadamilare**

Junior Full Stack Developer

Based in São Paulo, Brazil.

Interested in building practical web applications, solving technical problems, and developing solutions that create value for businesses and users.

**GitHub:** https://github.com/saheedev123

**Project:** https://bairroservices.com

---

## License

This project is currently maintained as a personal development and portfolio project.
