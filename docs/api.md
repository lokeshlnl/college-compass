# CollegeCompass API Specification 🎓

This document details the REST API endpoints available in the CollegeCompass platform.

All request and response payloads use JSON format. Centralized error handling returns consistent JSON shapes for all errors.

---

## Centralized Error Structure

When an API request encounters an issue, the endpoint returns a standardized error response:

```json
{
  "success": false,
  "message": "Error details description",
  "errors": { ... } // Optional object detailing field-specific validation errors (e.g. Zod failures)
}
```

Common status codes returned:
* `400 Bad Request`: Input schema validation failed.
* `401 Unauthorized`: Missing or invalid session token cookie.
* `404 Not Found`: Requested resource (college, user) does not exist.
* `500 Internal Error`: An unexpected server exception occurred.

---

## Authentication Endpoints

### 1. Register User
* **Endpoint**: `POST /api/auth/signup`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "password123"
  }
  ```
* **Success Response (200 OK)**:
  * **Cookies Set**: `authToken` (HttpOnly, Secure, SameSite=Lax, Max-Age=7 days)
  * **Body**:
    ```json
    {
      "success": true,
      "message": "Registration successful",
      "user": {
        "id": "user-uuid-123",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "role": "USER",
        "createdAt": "2026-05-25T15:00:00.000Z"
      }
    }
    ```

### 2. Login User
* **Endpoint**: `POST /api/auth/login`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "email": "john.doe@example.com",
    "password": "password123"
  }
  ```
* **Success Response (200 OK)**:
  * **Cookies Set**: `authToken` (HttpOnly, Secure, SameSite=Lax, Max-Age=7 days)
  * **Body**:
    ```json
    {
      "success": true,
      "message": "Login successful",
      "user": {
        "id": "user-uuid-123",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "role": "USER",
        "createdAt": "2026-05-25T15:00:00.000Z"
      }
    }
    ```

### 3. Current User Profile
* **Endpoint**: `GET /api/auth/me`
* **Authentication**: Requires `authToken` cookie.
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "user": {
      "id": "user-uuid-123",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "role": "USER",
      "createdAt": "2026-05-25T15:00:00.000Z"
    }
  }
  ```

### 4. Logout User
* **Endpoint**: `POST /api/auth/logout`
* **Success Response (200 OK)**:
  * **Cookies Cleared**: `authToken` cookie is deleted immediately.
  * **Body**:
    ```json
    {
      "success": true,
      "message": "Logged out successfully"
    }
    ```

---

## College Endpoints

### 1. List Colleges (Search, Filters, Sort & Pagination)
* **Endpoint**: `GET /api/colleges`
* **Query Parameters**:
  * `search` (string, optional): Searches in college name, description, and location.
  * `location` (string, optional): Filters by city or state.
  * `category` (string, optional): Filters by vertical (e.g. `Engineering`, `Management`, `Medical`, `Commerce`, `Science`, `Arts`).
  * `minFee` (number, optional): Minimum annual course fee.
  * `maxFee` (number, optional): Maximum annual course fee.
  * `sortBy` (enum, optional): Sort field: `rating` (default), `establishedYear`, `name`.
  * `sortOrder` (enum, optional): Sort order: `desc` (default) or `asc`.
  * `page` (number, optional): Page index (default: `1`).
  * `limit` (number, optional): Items per page (default: `10`).
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "colleges": [
        {
          "id": "college-uuid-1",
          "name": "Indian Institute of Technology Bombay",
          "slug": "iit-bombay",
          "description": "IIT Bombay is a premier public research university...",
          "establishedYear": 1958,
          "location": "Mumbai",
          "state": "Maharashtra",
          "category": "Engineering",
          "logoUrl": "/logos/iit-bombay.png",
          "imageUrl": "/images/iit-bombay.jpg",
          "rating": 4.9,
          "website": "https://www.iitb.ac.in",
          "createdAt": "2026-05-25T15:00:00.000Z",
          "updatedAt": "2026-05-25T15:00:00.000Z",
          "courses": [
            {
              "id": "course-uuid-1",
              "name": "B.Tech Computer Science & Engineering",
              "durationYears": 4,
              "feesPerYear": 220000,
              "seats": 120
            }
          ],
          "placements": [
            {
              "id": "placement-uuid-1",
              "year": 2024,
              "highestPackageLpa": 168,
              "averagePackageLpa": 23.5,
              "placementPercentage": 92.5,
              "topRecruiters": ["Google", "Microsoft", "Uber"]
            }
          ]
        }
      ],
      "total": 1,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  }
  ```

### 2. College Details (By Slug)
* **Endpoint**: `GET /api/colleges/[slug]`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "college": {
      "id": "college-uuid-1",
      "name": "Indian Institute of Technology Bombay",
      "slug": "iit-bombay",
      "description": "IIT Bombay is a premier public research university...",
      "establishedYear": 1958,
      "location": "Mumbai",
      "state": "Maharashtra",
      "category": "Engineering",
      "logoUrl": "/logos/iit-bombay.png",
      "imageUrl": "/images/iit-bombay.jpg",
      "rating": 4.9,
      "website": "https://www.iitb.ac.in",
      "courses": [ ... ],
      "placements": [ ... ],
      "reviews": [
        {
          "id": "review-uuid-1",
          "userId": "user-uuid-123",
          "collegeId": "college-uuid-1",
          "rating": 5,
          "comment": "Excellent academics and wonderful campus environment.",
          "createdAt": "2026-05-25T15:00:00.000Z",
          "user": {
            "name": "John Doe"
          }
        }
      ]
    }
  }
  ```

---

## Review Endpoints

### 1. Submit a Review
* **Endpoint**: `POST /api/reviews`
* **Authentication**: Requires `authToken` cookie.
* **Request Body**:
  ```json
  {
    "collegeId": "college-uuid-1",
    "rating": 5,
    "comment": "Excellent campus life and wonderful professors."
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Review submitted successfully",
    "review": {
      "id": "review-uuid-2",
      "userId": "user-uuid-123",
      "collegeId": "college-uuid-1",
      "rating": 5,
      "comment": "Excellent campus life and wonderful professors.",
      "createdAt": "2026-05-25T15:05:00.000Z",
      "user": {
        "name": "John Doe"
      }
    }
  }
  ```
