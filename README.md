# HR Central – Frontend

## Overview

HR Central is a Human Resource Management System (HRMS) frontend built using React. It provides a user interface for managing employees, departments, positions, employee requests, performance reviews, and recruitment activities.

The frontend communicates with the backend REST API to retrieve and manage application data.

## Technologies Used

- **React 19** – JavaScript library for building user interfaces.
- **Vite** – Frontend development and build tool.
- **Material UI (MUI)** – UI component library.
- **MUI X Charts** – Data visualization and dashboard charts.
- **Emotion** – CSS-in-JS styling.
- **Axios** – HTTP requests and backend API communication.
- **React Router** – Client-side routing.
- **ESLint** – Code quality and linting.

## Features

- User authentication pages.
- Dashboard displaying HR information.
- Homepage.
- Employee management interface.
- Department management interface.
- Position management interface.
- Employee request management.
- Performance review management.
- Job vacancy management.
- Candidate management.
- Interview management.
- Backend API integration.
- Reusable components and shared application context.

## Getting Started

### Prerequisites

Install:

- Node.js
- npm

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/HSN-Gallaf/hr-central-frontend.git
cd hr-central-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_API_URL=your-backend-api-url
```

### 4. Start the development server

```bash
npm run dev
```

The frontend development server will start using Vite.

### 5. Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Application Modules

The frontend is organized into separate pages and reusable components.

| Module             | Description                                         |
| ------------------ | --------------------------------------------------- |
| Authentication     | Handles user authentication pages.                  |
| Dashboard          | Displays HR dashboard information and charts.       |
| Homepage           | Main application homepage.                          |
| Employee           | Provides the employee management interface.         |
| Department         | Provides the department management interface.       |
| Positions          | Provides the position management interface.         |
| Request            | Provides the employee request management interface. |
| Performance Review | Provides the performance review interface.          |
| Job Vacancy        | Provides the job vacancy management interface.      |
| Candidate          | Provides the candidate management interface.        |
| Interview          | Provides the interview management interface.        |

## User Stories

### Authentication

- As a user, I want to log in so that I can access the HR system.

### Dashboard

- As an administrator, I want to view dashboard information to monitor HR activities.

### Employee Management

- As an administrator, I want to view, create, update, and delete employee records.
- As an administrator, I want to manage employee information.

### Department and Position Management

- As an administrator, I want to manage company departments.
- As an administrator, I want to manage positions within departments.

### Employee Requests

- As an employee, I want to submit and view my requests.
- As an administrator, I want to review employee requests and update their status.

### Performance Reviews

- As an employee, I want to view my performance reviews.
- As an administrator, I want to manage employee performance reviews.

### Recruitment

- As an administrator, I want to manage job vacancies.
- As an administrator, I want to manage candidates and their interviews.

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── pages/
│   ├── auth/
│   ├── candidate/
│   ├── department/
│   ├── employee/
│   ├── interview/
│   ├── jobVacancy/
│   ├── positions/
│   ├── performanceReview/
│   ├── request/
│   ├── Dashboard.jsx
│   ├── dashboard.css
│   ├── Homepage.jsx
│   └── homepage.css
```

## Backend Integration

The frontend communicates with the HR Central backend through RESTful API endpoints using Axios.

Backend repository:

https://github.com/HSN-Gallaf/hr-central-backend
