# Student Record Manager (Task 1)

Simple in-memory student record manager built with Node + Express.

## Routes

1. `GET /students` — Return all students  
2. `POST /students` — Add a new student  
   - Request body example:
     ```json
     {
       "name": "Rahul",
       "marks": 92
     }
     ```
3. `GET /students/:id` — Return student by ID

## Quickstart

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   Server defaults to port `3000`. Use `PORT` environment variable to change it:
   ```bash
   PORT=4000 npm start
   ```

## Examples

- List students:
  ```bash
  curl http://localhost:3000/students
  ```

- Add a student:
  ```bash
  curl -X POST http://localhost:3000/students \
    -H "Content-Type: application/json" \
    -d '{"name":"Rahul","marks":92}'
  ```

- Get by id:
  ```bash
  curl http://localhost:3000/students/2
  ```

## Notes

- Data is stored in-memory (array). Restarting the server will reset data.
- This project is intended as a small task implementation and is GitHub-ready.
