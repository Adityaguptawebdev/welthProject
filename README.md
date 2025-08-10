# Portfolio Analytics Dashboard

A full-stack web application for tracking and analyzing investment portfolios. This dashboard provides comprehensive insights into holdings, asset allocation, and performance metrics.
<img width="2559" height="1428" alt="Screenshot 2025-08-10 083149" src="https://github.com/user-attachments/assets/011eeac5-53df-4258-aa47-8fb03457e4c4" />
<img width="2447" height="1179" alt="Screenshot 2025-08-10 083157" src="https://github.com/user-attachments/assets/e1777d9e-4eca-470a-b075-05d1ecff9edf" />

<img width="2492" height="1316" alt="Screenshot 2025-08-10 083207" src="https://github.com/user-attachments/assets/95b853bf-feff-4256-921c-dce5062bfd6b" />



## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Backend API](#backend-api)
- [Frontend Components](#frontend-components)
- [Installation](#installation)
- [Usage](#usage)
- [Development](#development)
- [Deployment](#deployment)

## Features

- **Portfolio Overview**: Summary cards displaying total value, gain/loss, and risk level
- **Asset Allocation**: Visual breakdown of investments by sector
- **Holdings Management**: Detailed table of all holdings with performance metrics
- **Performance Analysis**: Chart visualization of individual asset performance
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
welthProject/
├── backend/
│   ├── controllers/
│   ├── data/
│   ├── routes/
│   ├── app.js
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## Backend API

The backend is built with Node.js and Express, providing RESTful API endpoints for portfolio data.

### Technologies Used

- Node.js
- Express.js
- CORS

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/portfolio/holdings` | GET | Retrieve all portfolio holdings |
| `/api/portfolio/allocation` | GET | Get asset allocation by sector |
| `/api/portfolio/performance` | GET | Fetch performance metrics for holdings |
| `/api/portfolio/summary` | GET | Get portfolio summary statistics |

### Data Storage

Portfolio data is stored in `backend/data/holdings.json` as a JSON file.

## Frontend Components

The frontend is built with React and Vite, featuring several key components:

### SummaryCards

Displays key portfolio metrics:
- Total Portfolio Value
- Total Gain/Loss
- Risk Level
- Number of Holdings

### AllocationCharts

Visualizes asset allocation by sector using pie and bar charts.

### HoldingsTable

Tabular view of all holdings with details:
- Symbol and company name
- Quantity and average price
- Current price and market value
- Gain/loss metrics

### PerformanceChart

Interactive chart showing performance metrics for all holdings.

### Technologies Used

- React 18
- Vite
- Axios for API requests
- Recharts for data visualization
- ESLint for code quality

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Running the Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

   The backend server will start on port 5000.

### Running the Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and visit `http://localhost:5173`

### Building for Production

To create a production build of the frontend:

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Development

### Backend Development

The backend uses nodemon for development, which automatically restarts the server when code changes are detected.

### Frontend Development

The frontend uses Vite for hot module replacement (HMR) during development.

### Code Structure

- Backend routes are defined in `backend/routes/`
- Frontend components are in `frontend/src/components/`
- API service is in `frontend/src/services/api.js`

## Deployment

### Backend Deployment

For production deployment, consider using:
- PM2 process manager
- Docker containerization
- Cloud platforms like Heroku, AWS, or Azure

### Frontend Deployment

The frontend can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Ensure the API URL in `frontend/src/services/api.js` points to your production backend URL.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the ISC License.
