# Robust Backend API 

This project is a backend API built using Node.js and Express.js. It provides endpoints for managing recipes, including creating, retrieving, updating, and deleting recipes. The API uses in-memory storage for simplicity.



# Install the dependencies:
   
   npm install
   npm install dotenv cookie-parser express

# Create a `.env` file in the root directory and set the desired port:
   PORT=3000

# Start the server:

node server.js
    
The server will start on the port specified in the `.env` file or default to port 3000.

## API Endpoints

- `GET /api/recipes`: Retrieve all recipes
- `POST /api/recipes`: Create a new recipe
- `PUT /api/recipes/:id`: Update an existing recipe by ID
- `DELETE /api/recipes/:id`: Delete a recipe by ID

# GitHub Repository
GitHub: 