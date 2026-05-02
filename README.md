# Library Management Frontend

A simple JavaScript frontend for managing library items, corresponding to the Library JPA entity.

## Features

- Add new library items
- View all library items
- Delete library items

## Setup

1. Ensure your backend is running and accessible at `http://localhost:8080/api/libraries`. Adjust the `API_BASE_URL` in `app.js` if needed.

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Open your browser to `http://localhost:3000`

## Backend API Endpoints

The frontend expects the following REST endpoints:

- `GET /api/libraries` - Get all libraries
- `POST /api/libraries` - Create a new library
- `DELETE /api/libraries/{id}` - Delete a library by ID

## Files

- `index.html` - Main HTML page
- `app.js` - JavaScript logic
- `style.css` - CSS styling
- `package.json` - Project configuration