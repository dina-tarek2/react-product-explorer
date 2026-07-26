# 🛍️ React Product Explorer

A modern and responsive product browsing application built with React and Vite. The app fetches product data from the Fake Store API, allowing users to browse, search, filter, and view detailed product information through a clean and intuitive interface.

## 🚀 Live Demo

🔗 https://react-product-explorer-tau.vercel.app/

## 📸 Preview

_Add screenshots here after deploying the project._

--- ![ProductsList](src/assets/list.png)
    ![DetailsPage](src/assets/details.png)
    ![Mobile](src/assets/listOnMobile.png)
    ![Mobile](src/assets/detailsMobile.png)

## ✨ Features

- Browse all available products
- Search products by title
- Filter products by category
- View detailed information for each product
- Dynamic routing using React Router
- Responsive design for desktop, tablet, and mobile
- Product rating with star visualization
- Loading and error handling
- Custom React Hooks for data fetching
- Clean project architecture with separated business logic

---

## 🛠️ Built With

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- React Icons
- Fetch API
- Fake Store API

---

## 📂 Project Structure

```text
src/
│
├── api/
├── components/
│   ├── Filter.jsx
│   ├── ProductCard.jsx
│   └── Search.jsx
│
├── hooks/
│   ├── useProduct.js
│   └── useProducts.js
│
├── pages/
│   ├── MainPage.jsx
│   ├── ProductDetailsPage.jsx
│   ├── ProductListPage.jsx
│   └── NotFoundPage.jsx
│
├── services/
│   └── productService.js
│
├── utils/
│   └── Rating.js
|
├── App.jsx
└── main.jsx
```

---

## 🧠 Concepts Practiced

- Functional Components
- React Hooks
- Custom Hooks
- API Integration
- State Management
- Conditional Rendering
- Component Reusability
- Dynamic Routing
- Responsive UI Design
- Separation of Concerns

---

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/dina-tarek2/react-product-explorer.git
```

Navigate to the project folder

```bash
cd react-product-explorer
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Build the project

```bash
npm run build
```

---

## 🌐 API

This project uses the Fake Store API.

https://fakestoreapi.com/products

---

## 📌 Future Improvements

- Debounced Search
- Product Sorting
- Skeleton Loading
- Related Products
- Shopping Cart
- Favorites
- Pagination
- Dark Mode

---

## 👩‍💻 Author

**Dina Tarek**

- GitHub: https://github.com/dina-tarek2
- LinkedIn: https://www.linkedin.com/in/dina-tarek-46089b310/
