🧩 Dynamic Form Builder (Backend)
📘 Overview

The Dynamic Form Builder is a Node.js and Express-based backend application that allows admins to create custom forms dynamically, define fields, and manage user submissions. It also supports file uploads, input sanitization, and minimal authentication for secure API access.

⚙️ Tech Stack

Node.js – Runtime environment

Express.js – Backend framework

MongoDB (Mongoose) – Database for storing forms, fields, and submissions

dotenv – Environment configuration

multer – For file uploads

express-validator – For input sanitization

cors – Enable frontend-backend communication

nodemon – For development auto-restart

📦 Installation & Setup
1. Clone the repository
git clone https://github.com/your-username/dynamic-form-builder.git
cd dynamic-form-builder

2. Install dependencies
npm install

3. Create a .env file
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/formDB
ADMIN_TOKEN=your_admin_secret

4. Start the server
npm run dev


The server will start on:
http://localhost:5000

🧱 Project Structure
src/
├── config/
│   └── db.js
├── controllers/
│   ├── fieldController.js
│   ├── formController.js
│   └── submissionController.js
├── middleware/
│   └── adminAuth.js
├── models/
│   ├── Field.js
│   ├── Form.js
│   └── Submission.js
├── public/
│   └── index.html
├── routes/
│   ├── fieldRoutes.js
│   ├── formRoutes.js
│   └── submissionRoutes.js
├── uploads/
├── server.js

🧩 File-by-File Explanation
📁 src/config/db.js

Connects the application to MongoDB using mongoose.connect().

Reads MONGO_URI from .env.

Exports the connection function for reuse.

📁 src/models/

Form.js → Defines the structure for form data (form name, description, fields array).

Field.js → Defines dynamic field properties (label, type, placeholder, required, options).

Submission.js → Stores user responses, linked to a form ID.

📁 src/controllers/

formController.js → Handles creating, updating, fetching, and deleting forms.

fieldController.js → Manages CRUD for individual form fields.

submissionController.js → Handles saving and retrieving user submissions, including file uploads.

📁 src/routes/

formRoutes.js → Routes for form-related APIs (/api/forms).

fieldRoutes.js → Routes for field-related APIs (/api/fields).

submissionRoutes.js → Routes for submission handling (/api/submissions).

📁 src/middleware/adminAuth.js

Minimal authentication middleware using a static admin token from .env.

Checks Authorization header to allow admin-only actions like creating/deleting forms.

📁 src/public/index.html

Simple static page or documentation placeholder served via Express static middleware.

📁 src/uploads/

Directory where uploaded files are temporarily stored using multer.

📄 src/server.js

Entry point of the backend.

Sets up Express app, routes, middleware, and database connection.

Enables CORS, JSON parsing, and serves static files.

🔐 Security & Basics

Admin Authentication:
Implemented via adminAuth.js using a static token from .env.

Input Sanitization:
Done using express-validator to prevent injections and unsafe data.

File Upload Safety:
Configured multer for controlled file storage.

Environment Variables:
Sensitive data (DB URL, token, port) stored in .env.

🧪 API Endpoints (Summary)
🔸 Forms

POST /api/forms → Create new form

GET /api/forms → Get all forms

GET /api/forms/:id → Get specific form

PUT /api/forms/:id → Update form

DELETE /api/forms/:id → Delete form

🔸 Fields

POST /api/fields → Add new field to form

PUT /api/fields/:id → Update field

DELETE /api/fields/:id → Delete field

🔸 Submissions

POST /api/submissions/:formId → Submit form responses

GET /api/submissions/:formId → Get submissions for a specific form

🧠 How It Works (Functionality Flow)

Admin authenticates using a token to access form creation routes.

Form Builder allows dynamic field creation with types (text, number, file, dropdown, etc.).

Users submit responses; data is validated, sanitized, and saved to MongoDB.

File uploads are handled and stored in the /uploads directory.

Submissions can be viewed or fetched by admins via API.

🧰 Scripts
Command	Description
npm start	Run production server
npm run dev	Start development server with nodemon
npm install	Install dependencies
✅ Future Enhancements

JWT-based user authentication

Role-based access (Admin/User)

Dashboard for form analytics

Cloud file uploads (AWS S3, Cloudinary)