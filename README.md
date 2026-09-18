# 🌍 Wanderlust

> A full-stack travel accommodation web application built with Node.js, Express.js, MongoDB, EJS, and modern web technologies.

---

## 📖 About the Project

**Wanderlust** is a full-stack travel accommodation platform that allows users to explore, create, manage, and review accommodation listings.

The project demonstrates the implementation of a complete web application with:

- 👤 User authentication
- 🏠 Listing management
- ⭐ Reviews and ratings
- 🗺️ Interactive maps
- ☁️ Cloud image storage
- 🔐 Authentication and authorization
- 🗄️ MongoDB database management
- 🍪 Session management
- ✅ Server-side validation
- 🚀 Cloud deployment

---

## ✨ Features

### 👤 User Authentication
- User registration and login
- Logout functionality
- Password authentication using Passport.js
- Persistent login sessions
- Protected routes

### 🏠 Listing Management
- Create new accommodation listings
- View all listings
- View individual listing details
- Edit listings
- Delete listings
- Upload listing images
- Store listing information in MongoDB

### ⭐ Reviews & Ratings
- Add reviews to listings
- Add ratings
- View reviews
- Delete reviews
- Associate reviews with users and listings

### 🗺️ Maps & Location
- Interactive maps using Mapbox
- Display listing locations
- Store geographical coordinates
- Visualize listings on a map

### ☁️ Image Uploads
- Upload listing images
- Process images using Multer
- Store images using Cloudinary
- Save image URLs with listing information

### 🔐 Authorization
- Only authenticated users can perform protected actions
- Listing owners can edit or delete their listings
- Users can manage their own reviews

### 💬 Flash Messages
- Login and logout feedback
- Listing operation messages
- Review operation messages
- Validation and error feedback

---

## 🛠️ Technologies Used

### 🎨 Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap
- EJS
- EJS-Mate

### ⚙️ Backend
- Node.js
- Express.js

### 🗄️ Database
- MongoDB
- Mongoose
- MongoDB Atlas

### 🔑 Authentication
- Passport.js
- Passport-Local
- Passport-Local-Mongoose

### ☁️ Image Storage
- Cloudinary
- Multer
- Multer-Storage-Cloudinary

### 🗺️ Maps
- Mapbox

### 🔧 Other Tools
- Express Session
- Connect-Mongo
- Connect-Flash
- Joi
- Method-Override
- Dotenv
- Nodemon

### 🚀 Deployment & Version Control
- Git
- GitHub
- Render

---

## 🔄 System Workflow

The overall request flow of the Wanderlust application is:

```text
                         👤 USER
                           │
                           ▼
                    🌐 WEB BROWSER
                           │
                           │ HTTP Request
                           ▼
                  🚀 EXPRESS SERVER
                           │
                           ▼
                       🛣️ ROUTES
                           │
                           ▼
                     🔐 MIDDLEWARE
                           │
              ┌────────────┼────────────┐
              │            │            │
              ▼            ▼            ▼
        🔑 Authentication  🛡️ Authorization  ✅ Validation
              │            │            │
              └────────────┼────────────┘
                           │
                           ▼
                     🎮 CONTROLLER
                           │
                           ▼
                    📦 MONGOOSE MODEL
                           │
                           ▼
                  ☁️ MONGODB ATLAS
                           │
                           ▼
                     🎮 CONTROLLER
                           │
                           ▼
                      🖼️ EJS VIEW
                           │
                           ▼
                    🌐 WEB BROWSER
                           │
                           ▼
                     👤 USER
```

---

## 🔗 External Services Workflow

Wanderlust communicates with several external services:

```text
                         🚀 WANDERLUST
                              │
              ┌───────────────┼───────────────┐
              │               │               │
              ▼               ▼               ▼
        ☁️ Cloudinary     🗺️ Mapbox      ☁️ MongoDB Atlas
        Image Storage     Maps & Geo       Database
              │               │               │
              └───────────────┼───────────────┘
                              │
                              ▼
                       🌐 WEB APPLICATION
```

---

## 🔐 Authentication Workflow

Passport.js is used to authenticate users and maintain their login state.

```text
                         👤 USER
                           │
                           ▼
                    📝 LOGIN FORM
                           │
                           ▼
                     🛣️ USER ROUTE
                           │
                           ▼
                     🔑 PASSPORT.JS
                           │
                           ▼
                  👤 USER VERIFICATION
                           │
                           ▼
                    🍪 SESSION CREATED
                           │
                           ▼
                  ☁️ SESSION STORED
                     IN MONGODB
                           │
                           ▼
                    🌐 USER LOGGED IN
                           │
                           ▼
                    🛡️ PROTECTED ROUTES
```

---

## 🏠 Listing Creation Workflow

```text
                         👤 USER
                           │
                           ▼
                  📝 CREATE LISTING FORM
                           │
                           ▼
                      🛣️ ROUTE
                           │
                           ▼
                  🔐 AUTHENTICATION
                           │
                           ▼
                     🛡️ VALIDATION
                           │
                           ▼
                     📷 IMAGE UPLOAD
                           │
                           ▼
                    ☁️ CLOUDINARY
                           │
                           ▼
                    🔗 IMAGE URL
                           │
                           ▼
                   📦 MONGOOSE MODEL
                           │
                           ▼
                  ☁️ MONGODB ATLAS
                           │
                           ▼
                    ✅ LISTING SAVED
                           │
                           ▼
                     🖼️ LISTING PAGE
```

---

## ⭐ Review Workflow

```text
                         👤 USER
                           │
                           ▼
                      ⭐ REVIEW FORM
                           │
                           ▼
                      🛣️ REVIEW ROUTE
                           │
                           ▼
                    🔐 AUTHENTICATION
                           │
                           ▼
                     🛡️ VALIDATION
                           │
                           ▼
                    📦 REVIEW MODEL
                           │
                           ▼
                   ☁️ MONGODB ATLAS
                           │
                           ▼
                     ⭐ REVIEW SAVED
                           │
                           ▼
                    🖼️ LISTING PAGE
```

---

## 🗄️ Database Structure

Wanderlust uses **MongoDB** as the database and **Mongoose** for interacting with MongoDB.

### 👤 Users

Stores user authentication and account information.

```text
User
 ├── Username
 ├── Password Hash
 └── Other User Information
```

### 🏠 Listings

Stores accommodation information.

```text
Listing
 ├── Title
 ├── Description
 ├── Image
 ├── Price
 ├── Location
 ├── Country
 ├── Owner
 └── Geometry
```

### ⭐ Reviews

Stores reviews associated with users and listings.

```text
Review
 ├── Comment
 ├── Rating
 ├── Author
 └── Listing
```

---

## 🍪 Session Management

HTTP requests are stateless, so sessions are used to remember authenticated users between requests.

Wanderlust uses:

- Express Session
- Connect-Mongo
- MongoDB Atlas
- Passport.js

The session flow is:

```text
👤 USER LOGS IN
      │
      ▼
🔑 PASSPORT AUTHENTICATES USER
      │
      ▼
🍪 SESSION CREATED
      │
      ▼
🌐 SESSION ID STORED IN COOKIE
      │
      ▼
☁️ SESSION DATA STORED IN MONGODB
      │
      ▼
📨 FUTURE REQUESTS INCLUDE SESSION ID
      │
      ▼
🔍 SERVER RETRIEVES SESSION
      │
      ▼
👤 USER REMAINS LOGGED IN
```

---

## 📷 Image Upload Workflow

Listing images are stored using Cloudinary.

```text
👤 USER
  │
  ▼
📷 SELECT IMAGE
  │
  ▼
📝 MULTIPART FORM
  │
  ▼
📦 MULTER
  │
  ▼
☁️ CLOUDINARY
  │
  ▼
🔗 CLOUDINARY IMAGE URL
  │
  ▼
🗄️ MONGODB
  │
  ▼
🏠 LISTING
  │
  ▼
🖼️ IMAGE DISPLAYED
```

---

## 🗺️ Map Workflow

Listing locations are displayed using Mapbox.

```text
🏠 LISTING
    │
    ▼
📍 LOCATION
    │
    ▼
🗺️ GEOCODING
    │
    ▼
🌐 LONGITUDE + LATITUDE
    │
    ▼
🗺️ MAPBOX
    │
    ▼
📍 MAP MARKER
    │
    ▼
👤 USER VIEWS LOCATION
```

---

## 🛡️ Validation & Error Handling

The application uses **Joi** for server-side validation.

Validation helps ensure that submitted listing and review data follows the expected structure before being stored in the database.

The application also uses custom error-handling utilities such as:

- `ExpressError`
- `wrapAsync`

This helps handle errors from asynchronous Express routes and provides a consistent error-handling mechanism.

---

## 📂 Project Structure

```text
Wanderlust/
│
├── controllers/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/
│   ├── layouts/
│   ├── includes/
│   ├── listings/
│   └── users/
│
├── public/
│   ├── css/
│   └── js/
│
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── app.js
├── schema.js
├── cloudConfig.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🔑 Environment Variables

The application uses environment variables to store sensitive configuration values.

Create a `.env` file in the project root:

```env
ATLASDB_URL=your_mongodb_atlas_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_token
```

### ⚠️ Security

Never upload your actual `.env` file or API credentials to GitHub.

Make sure `.env` is included in `.gitignore`.

---

## 💻 Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Vanshika-279/Airbnb.git
```

### 2️⃣ Navigate to the Project

```bash
cd Airbnb
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Create Environment Variables

Create a `.env` file and add your MongoDB Atlas, Cloudinary, and Mapbox credentials.

### 5️⃣ Start the Application

```bash
node app.js
```

Or use Nodemon:

```bash
nodemon app.js
```

### 6️⃣ Open the Application

```text
http://localhost:8080
```

---

## 🚀 Deployment

Wanderlust is deployed using **GitHub and Render**, with MongoDB Atlas providing the cloud database.

### 🔄 Deployment Workflow

```text
💻 LOCAL PROJECT
       │
       ▼
📦 GIT
       │
       │ git add .
       ▼
📝 GIT COMMIT
       │
       ▼
🐙 GITHUB
       │
       ▼
🚀 RENDER
       │
       ▼
🌐 DEPLOYED APPLICATION
       │
       ▼
☁️ MONGODB ATLAS
```

### Git Commands

Add project files:

```bash
git add .
```

Create a commit:

```bash
git commit -m "Add Project Files"
```

Connect GitHub repository:

```bash
git remote add origin https://github.com/Vanshika-279/Airbnb.git
```

Push the project:

```bash
git push -u origin main
```

---

## 🌐 Live Demo

The deployed application is hosted on Render.

**Live Application:**

https://wanderlust-2jld.onrender.com

---

## 🔮 Future Improvements

Possible future improvements include:

- 🔎 Advanced search and filtering
- 🏷️ Listing categories
- ❤️ Wishlist functionality
- 📅 Booking functionality
- 💳 Payment integration
- 📧 Email notifications
- 👤 User profile pages
- 🗺️ Advanced location-based search
- 📱 Improved mobile responsiveness
- 📄 Pagination
- 🤖 Recommendation system
- 👨‍💼 Admin dashboard
- 🧪 Automated testing

---

## 🎓 Learning Outcomes

This project provided practical experience in:

- 🌐 Full-stack web development
- ⚙️ Node.js and Express.js
- 🛣️ RESTful routing
- 🏗️ MVC architecture
- 🗄️ MongoDB and Mongoose
- 🔄 CRUD operations
- 🔐 Authentication and authorization
- 🍪 Sessions and cookies
- 🧩 Express middleware
- ✅ Server-side validation
- 🛡️ Error handling
- 📷 File uploads
- ☁️ Cloudinary
- 🗺️ Mapbox
- 🔑 Environment variables
- 🐙 Git and GitHub
- ☁️ Cloud databases
- 🚀 Web application deployment

---

## 👩‍💻 Author

### Vanshika Chiratanagalla

**B.Tech Computer Science and Engineering**

🐙 GitHub:  
https://github.com/Vanshika-279

---

## 📄 License

This project was developed for educational and portfolio purposes.

---