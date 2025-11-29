# CertMinder

A SaaS application for tracking insurance certificate expirations for property managers.

## Features

- **Dashboard**: Display vendors with Name, Email, Expiry Date, and Status (Valid/Expiring/Expired)
- **Add Vendor**: Form to add new vendors with certificate information
- **Status Tracking**: Automatic status calculation based on expiry dates
  - Valid: More than 30 days until expiration
  - Expiring: 30 days or less until expiration
  - Expired: Past expiration date
- **Stripe Integration**: Subscribe to Pro plan via Stripe Checkout
- **Background Job**: Script to check for certificates expiring in 30 days
- **Professional UI**: Clean interface built with Tailwind CSS
- **Docker Support**: Easy deployment with Docker and Docker Compose

## Tech Stack

### Backend
- Node.js
- Express.js
- Prisma (ORM)
- SQLite (Database)
- Stripe (Payments)

### Frontend
- React
- Vite
- Tailwind CSS
- React Router

## Prerequisites

- Node.js 18+ (for local development)
- Docker and Docker Compose (for containerized deployment)
- Stripe account (for payment integration)

## Local Development Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd certminder
```

### 2. Set up environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Stripe secret key:

```
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
```

### 3. Install dependencies

**Backend:**
```bash
cd backend
npm install
npx prisma generate
npx prisma db push
```

**Frontend:**
```bash
cd frontend
npm install
```

### 4. Run the application

**Backend (in backend directory):**
```bash
npm run dev
```
The API will be available at http://localhost:5000

**Frontend (in frontend directory):**
```bash
npm run dev
```
The app will be available at http://localhost:5173

### 5. Run the expiration check script

```bash
cd backend
npm run check-expirations
```

This will check for certificates expiring in the next 30 days and print "Sending email to [email]" for each one.

## Docker Deployment

### 1. Set up environment variables

Create a `.env` file in the root directory with your Stripe secret key:

```
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
```

### 2. Build and run with Docker Compose

```bash
docker-compose up -d
```

The application will be available at:
- Frontend: http://localhost
- Backend API: http://localhost:5000

### 3. Stop the application

```bash
docker-compose down
```

### 4. View logs

```bash
docker-compose logs -f
```

## API Endpoints

### Vendors

- `GET /api/vendors` - Get all vendors with status
- `POST /api/vendors` - Create a new vendor
  ```json
  {
    "name": "Vendor Name",
    "email": "vendor@example.com",
    "expiryDate": "2024-12-31"
  }
  ```
- `DELETE /api/vendors/:id` - Delete a vendor

### Stripe

- `POST /api/create-checkout-session` - Create a Stripe checkout session

### Health

- `GET /api/health` - Health check endpoint

## Project Structure

```
certminder/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   ├── routes/                 # API routes (future expansion)
│   ├── scripts/
│   │   └── checkExpirations.js # Background job script
│   ├── server.js               # Express server
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx   # Main dashboard
│   │   │   ├── AddVendorForm.jsx
│   │   │   ├── Success.jsx     # Stripe success page
│   │   │   └── Cancel.jsx      # Stripe cancel page
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   ├── nginx.conf              # Nginx config for production
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

## Stripe Integration

The application uses Stripe Checkout for subscription payments. The Price ID is configured as `price_1SYvgs15KrVrjC43ZvW9OuAS`.

After successful payment, users are redirected to `/success`. If they cancel, they're redirected to `/cancel`.

## Background Job

The expiration check script can be run manually or scheduled using a cron job:

```bash
cd backend
npm run check-expirations
```

To schedule it with cron (Linux/Mac), add to crontab:

```bash
# Run daily at 9 AM
0 9 * * * cd /path/to/certminder/backend && npm run check-expirations
```

## Development

### Database Changes

After modifying `prisma/schema.prisma`:

```bash
cd backend
npx prisma db push
npx prisma generate
```

### View Database

```bash
cd backend
npx prisma studio
```

This opens a GUI at http://localhost:5555 to view and edit data.

## Production Considerations

1. **Database**: Consider migrating to PostgreSQL or MySQL for production
2. **Environment Variables**: Use secure secret management (not .env files)
3. **SSL/HTTPS**: Configure SSL certificates for production domains
4. **Stripe**: Switch to live mode and use production API keys
5. **Email**: Implement actual email sending in the expiration check script
6. **Monitoring**: Add application monitoring and error tracking
7. **Backups**: Implement regular database backups

## License

MIT
