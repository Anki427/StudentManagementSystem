
# Student Management System

A full-stack web application to manage student records easily. Users can add, view, update, and delete student information using a React frontend, FastAPI backend, and MySQL database.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- React.js
- Axios

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic

### Database
- MySQL

## Features

- Add new student records
- View all students
- Update student details
- Delete student records
- Store student information in MySQL
- REST API integration
- Input validation
- Responsive user interface

## Project Structure

```text
StudentManagementSystem/
│
├── Frontend/
│   └── myapp/
│
├── main.py
├── database.py
├── models.py
├── schemas.py
├── .env
├── .gitignore
└── README.md
```

## Backend Setup

1. Clone or download the project.
2. Create and activate a virtual environment.
3. Install dependencies:

```bash
pip install fastapi uvicorn sqlalchemy pymysql email-validator python-dotenv
```

4. Configure your database credentials in `.env`.
5. Start the backend:

```bash
uvicorn main:app --reload
```

6. Open API documentation:

http://127.0.0.1:8000/docs

## Frontend Setup

1. Navigate to the frontend folder:

```bash
cd Frontend/myapp
```

2. Install dependencies:

```bash
npm install
```

3. Start React:

```bash
npm start
```

4. Open:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /students | Add student |
| GET | /students | View all students |
| GET | /students/{id} | View student by ID |
| PUT | /students/{id} | Update student |
| DELETE | /students/{id} | Delete student |

## Database

Database Name: `student_management`

Table Name: `students`

## Author

Student Management System Project
