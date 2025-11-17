🚀 Admin & User Dashboard – React + Vite + Redux Toolkit + RTK Query

A modern dashboard application built using:

⚡ Vite + React

🟦 Redux Toolkit + RTK Query

🎨 Tailwind CSS

🔐 Authentication (Admin / User)

📦 Products & Users CRUD

🌗 Modern UI with Cards, Tables, Modals

📊 Charts (Charts.js/Recharts)

🧭 Sidebar + Header + Responsive Layout

This project includes role-based access, modern UI, pagination, filtering, and search with debouncing.

📁 Project Structure
src
 ├── components
 │    ├── Header.jsx
 │    ├── Sidebar.jsx
 │    ├── Charts
 │    │    ├── UserChart.jsx
 │    │    └── ProductChart.jsx
 │    └── ...
 ├── features
 │    ├── auth
 │    │    ├── authSlice.js
 │    ├── api
 │    │    ├── userApi.js
 │    │    └── productApi.js
 │    └── store.js
 ├── pages
 │    ├── LoginPage.jsx
 │    ├── Dashboard.jsx
 │    ├── UsersList.jsx
 │    ├── EditUser.jsx
 │    ├── CreateUser.jsx
 │    ├── ProductsList.jsx
 │    ├── CreateProduct.jsx
 │    ├── EditProduct.jsx
 │    └── Settings.jsx
 ├── App.jsx
 ├── main.jsx
 └── index.css

🛠️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/vishalvishwakarma6688/phantasm_assignment.git
cd your-repo

2️⃣ Install dependencies
npm install

3️⃣ Start development server
npm run dev

Open another terminal in the same directory and run
npm run mock-server

🔐 Login Credentials
Admin
Email: admin@company.com
Password: admin123

User
Email: user@company.com
Password: user123


✔ Admin has full CRUD access
✔ User has limited access
