# Node.js authentication & authorization API

This is backend project built using Node.js and express that implements authentication and authorization using JWT.
The project focuses on secure user authentication, role based access control, protected routes and centralized error handling.
This project is designed to demonstrate backend fundamentals such as API design, middleware, error handling and database interaction.

# Features

- User registration with hashed password
- user login with JWT token generation
- JWT- based authentication
- protected routes using auth middleware
- role based authorization(user / admin)
- global error handling
- proper HTTP status codes(400, 401, 403, 404, 500)
- MYSQL database integration
- API testing using postman

# Tech Stack

- Node.js
- express.js
- mysql
- JWT
- bcrypt
- postman

# Project Structure

src/ |-Controllers/ |-Middlewares |-routes |-utils |-config |-app.js |-server.js

# Environment Variables

create a .env file in root directory and add the following 

PORT=5000
DB_HOST = localhost
DB_USER = root
DB_NAME = yourDBname
DB_PASSWORD = yourpassword
DB_PORT = 3306
JWT_SECRET = yoursecretkey
