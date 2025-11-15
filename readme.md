* **Frontend**: React (Vite 5.2, Node 18 compatible)
* **Backend**: Flask
* **Database**: PostgreSQL
* **Features**:
  * User authentication (email/password + Google SSO)
  * Product management (Create, Read, Update, Delete)
  * Dashboard with analytics and external API data loading

## Requirements

* Node.js 18.x
* npm 9.x+
* Python 3.11+
* pip
* PostgreSQL server running 

## Project Structure

```
fullstack-project/
│
├─ backend/
│   ├─ app.py
│   ├─ db.py
│   ├─ models.py
│   ├─ auth_utils.py
│   ├─ products.py
│   ├─ external_loader.py
│   └─ requirements.txt
│
├─ frontend/
│   ├─ package.json
│   ├─ vite.config.js
│   ├─ public/
│   └─ src/
│       ├─ App.jsx
│       ├─ api.js
│       ├─ pages/
│       │   ├─ Login.jsx
│       │   ├─ Register.jsx
│       │   ├─ Dashboard.jsx
│       │   └─ Products.jsx
│       └─ components/
│           └─ Navbar.jsx
│
└─ README.docx / README.md
```

## Backend Setup (Flask + PostgreSQL)

1. Navigate to the backend folder:

```bash
cd backend
```
2. Create and activate a virtual environment:

```bash
python -m venv venv
source venv/bin/activate   # macOS/Linux
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Run the backend server:

```bash
python app.py
```

Backend will run on: `http://127.0.0.1:5001`.

---

## Frontend Setup (React + Vite 5.2)

> ⚠️ Make sure you **use Node 18**, not Node 20.

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install axios @react-oauth/google react-router-dom
```

3. Run the development server:

```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`.

---


