Deployment link:
Vercel : https://quickfind-market-9er3-cpv1joe0h-akashghosh3s-projects.vercel.app
Render: https://quickfind-backend.onrender.com/products
Due to server going down in EU West on Railway DB, I am not unable to add data on the Railway DB that's whay it is not showing data on the cloud but it is running properly on the local system
#  QuickFind Market – Full Stack Project Documentation

## \ Project Overview

QuickFind Market is a full-stack web application that allows users to search, filter, and sort products efficiently. The system is built using modern technologies and optimized backend queries to ensure performance and scalability.

---

##  Tech Stack

### Frontend:

* React (Create React App)
* Axios
* HTML, CSS, JavaScript

### Backend:

* Node.js
* Express.js

### Database:

* MySQL (Railway Cloud)

### Deployment:

* Frontend → Vercel
* Backend → Render

---

## Features

*  Search products by name (partial match)
*  Filter by price range (min & max)
*  Filter by category
*  Sort products (Low → High / High → Low)
*  Efficient backend query handling (SQL-based filtering)
*  Fully deployed full-stack application

---

 System Architecture

User → React Frontend → API (Express Backend) → MySQL Database

* Frontend sends requests using Axios
* Backend processes filters using SQL queries
* Database returns optimized results
* Frontend displays filtered data

---

 API Endpoint

### GET /products

#### Query Parameters:

* `search` → Product name
* `minPrice` → Minimum price
* `maxPrice` → Maximum price
* `category` → Product category
* `sort` → asc / desc

#### Example:

```
/products?search=Laptop&minPrice=50000&maxPrice=90000&category=Electronics&sort=asc
```

---

 Database Schema

```sql
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  price INT,
  category VARCHAR(100)
);
```

---

 Deployment Details

 Backend:

* Hosted on Render
* Uses environment variables for DB connection

 Database:

* Hosted on Railway (Cloud MySQL)

 Frontend:

* Hosted on Vercel
* Connected to deployed backend API

---

 Challenges Faced

* Database connection issues in deployment (localhost vs cloud DB)
* Handling empty filters without breaking SQL queries
* Fixing CORS and API connectivity
* Managing environment variables securely

---

 Solutions Implemented

* Switched to cloud database (Railway)
* Used dynamic SQL query building
* Implemented error handling in backend
* Used environment variables for secure configuration

---

 Future Improvements

* Add authentication (login/signup)
* Add product images
* Add pagination for large datasets
* Improve UI with modern design (cards, animations)

---

 Conclusion

This project demonstrates strong full-stack development skills including frontend development, backend API design, database management, and deployment. It reflects the ability to build scalable and production-ready applications.

---

 Author

Akash Ghosh
B.Tech CSE
Full Stack Developer

---
