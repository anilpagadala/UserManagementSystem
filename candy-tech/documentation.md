# Backend Code Documentation 

# User Management API (Node.js + Express + MongoDB)

## This backend provides APIs for user registration, login, and user management.


## Base URL

```
http://localhost:5000/api/users
```

---
# Authentication
**Most routes require **JWT Token**.**  
**Send it in request headers: Authorization: Bearer <your_token>**
---

## Endpoints

### STEP-1 Register User
**POST** `/register`

**Request Body**
```json
{
  "firstName": "Tony",
  "lastName": "Stark",
  "email": "ironman@test.com",
  "password": "123456"
}
```
**Response**
```
{
  "msg": "User registered successfully",
  "token": "<jwt_token>"
}
```
---
### STEP-2 Login User
**POST** `/login`

**Request Body**
```
{
  "email": "ironman@test.com",
  "password": "123456"
}
```
**Response**
```
{
  "msg": "Login successful",
  "token": "<jwt_token>"
}
```
---
### STEP-3 Get All Users
**GET** `/`
***(Protected --> Requires JWT)***
**Response**
```
{
  "users": [
    {
      "_id": "68a5e64fe02d8e211c9f15c9",
      "id": "1",
      "firstName": "Anil",
      "lastName": "Kumar",
      "email": "anil@test.com",
      "createdAt": "2025-08-20T15:14:23.064Z",
      "updatedAt": "2025-08-20T15:14:23.064Z",
      "__v": 0
    },
    {
      "_id": "68a607457f012420cf3b0196",
      "id": "2f0b7f69-949f-4c5b-8375-f39b79f7a5a2",
      "firstName": "Tony",
      "lastName": "Stark",
      "email": "ironman@test.com",
      "createdAt": "2025-08-20T17:35:01.161Z",
      "updatedAt": "2025-08-20T17:35:01.161Z",
      "__v": 0
    }
  ]
}
```
---
### STEP-4 Get Single Users
**GET** `/:id`
**Example**
```
GET /api/users/(use mongoid = _id)
```
---
### STEP-5 Update User
**PUT** `/:id`

**Request Body**
```
{
  "firstName": "Thor",
  "lastName": "Odinson"
}
```
**Response**
```
{
  "msg": "User updated successfully",
  "user": {
    "_id": "68a5fd3003fc5aa012e72195",
    "id": "2",
    "firstName": "Thor",
    "lastName": "Odinson",
    "email": "thor@test.com"
  }
}
```
---
### STEP-6 Delete User
**DELETE** `/:id`
**Response**
```
{ "msg": "User removed successfully" }
```
---
# To Run Backend
**Dependencies**

Install required packages:
```bash
cd backend
npm install express mongoose nodemon dotenv bcryptjs jsonwebtoken helmet morgan cors uuid 
```
**or**
```
npm install
```
### Running the Server
```
npm run dev
```
---
## Future Improvements

- **For production, a custom `ExpressError` class with `wrapAsync` can be used to handle all errors consistently and reduce repetitive try/catch blocks.**



