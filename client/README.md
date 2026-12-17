
# Women Support & Awareness Portal

## About the Project
Women Support & Awareness Portal is a web-based application designed to provide women with information about their legal rights, safety, government schemes, emergency helplines, and support resources.

The main goal of this project is to create awareness and make important information easily accessible.

## Features
- User-friendly Home Page
- Admin Registration and Login
- Admin Dashboard
- Add, Edit, and Delete Resources
- Women's Rights Information
- Women Safety Awareness
- Government Schemes
- Emergency Helplines
- Public Resources Display
- Responsive Design

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Vite
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Project Structure

```text
Women-Support-Awareness-Portal/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Install Frontend Dependencies
```bash
cd client
npm install
npm run dev
```

### 3. Install Backend Dependencies

Open another terminal:
```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server folder.

Add your MongoDB connection string and JWT secret.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start Backend
```bash
npm run dev
```

## Application URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Future Enhancements
- User Profile Management
- More Women Support Resources
- Advanced Search and Filtering
- Notifications
- Multilingual Support

## Author
**Jyoshitha**

B.Tech – Computer Science and Engineering  
Prathyusha Engineering College

## Conclusion
This project aims to support women by providing useful information, awareness, and access to important support services through a simple and accessible web application.
