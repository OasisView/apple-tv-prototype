# Apple TV Prototype

A full-stack streaming platform prototype inspired by Apple TV+. Browse movies, get personalized ML-powered recommendations, and manage your watchlist — all wrapped in a sleek, responsive UI.

---

## 🎯 Project Overview

This application combines a modern React frontend with a Flask backend and a dedicated ML recommendation engine. Users can browse 1,682 movies from the MovieLens 100K dataset, search by title or genre, sign up and log in, and receive personalized recommendations powered by 4 machine learning models.

---

## 🖥️ My Contributions (Frontend)

I built the entire frontend application from scratch, including:

- **Movie Browsing UI** — Responsive grid layout for discovering and browsing the full movie catalog with pagination
- **Search Functionality** — Real-time search interface for filtering movies by title and genre
- **Recommendation Display** — Dynamic UI components that present ML-generated personalized recommendations to users
- **User Authentication Screens** — Login and signup pages with form validation, integrated with JWT-based backend auth
- **Overall Layout & Styling** — Complete visual design system using Tailwind CSS, responsive across desktop and mobile
- **API Integration** — Connected all frontend views to the Flask backend and ML API endpoints, handling loading states and error handling
- **State Management** — Managed application state for user sessions, movie data, and recommendation results

### Frontend Tech Stack

| Technology | Purpose |
| --- | --- |
| **React** + **Vite** | Fast development with hot module replacement |
| **Tailwind CSS** | Utility-first responsive styling |
| **React Router** | Client-side routing and navigation |
| **Vite** | Build tooling and dev server (Port 5173) |

---

## 🏗️ Architecture

```
┌─────────────────────┐
│   React Frontend    │  (Vite - Port 5173)
│   Movie Browse/Search│
│   Auth Screens      │
│   Recommendation UI │
└──────────┬──────────┘
           │ HTTP/REST
           ▼
┌─────────────────────┐
│   Backend API       │  (Flask - Port 5555)
│   Movies / Auth     │
│   Trending          │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   ML API            │  (Flask - Port 8000)
│   EASE / ItemKNN    │
│   NeuralMF / DeepFM │
└─────────────────────┘
```

---

## ✨ Features

### 🎬 Movie Browsing & Search
- Browse all movies with paginated grid layout
- Search movies by title or genre
- View detailed movie information
- Trending movies section

### 🤖 ML-Powered Recommendations
- 4 recommendation algorithms: EASE, ItemKNN, NeuralMF, and DeepFM
- Personalized suggestions based on user interaction history
- Real-time recommendation generation

### 🔐 User Authentication
- JWT-based login and registration
- Secure password hashing
- Protected routes for personalized features

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+ (3.11 recommended)

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/OasisView/apple-tv-prototype.git
cd apple-tv-prototype
```

**2. Frontend Setup**
```bash
cd frontend
npm install
```

**3. Backend Setup**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
```

**4. ML API Setup**
```bash
cd api
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Running Locally

Open three terminals:

**Terminal 1 — Frontend:**
```bash
cd frontend && npm run dev
# Runs on http://localhost:5173
```

**Terminal 2 — Backend API:**
```bash
cd backend && source venv/bin/activate && python run.py
# Runs on http://localhost:5555
```

**Terminal 3 — ML API:**
```bash
cd api && source venv/bin/activate && python api.py
# Runs on http://localhost:8000
```

---

## 🛠️ Full Tech Stack

### Frontend (Manuel Roman)
| Technology | Purpose |
| --- | --- |
| React + Vite | UI framework and build tooling |
| Tailwind CSS | Responsive styling |
| React Router | Client-side navigation |

### Backend (David Omokagbor)
| Technology | Purpose |
| --- | --- |
| Flask | Python web framework |
| Flask-SQLAlchemy | Database ORM |
| PyJWT + Flask-Bcrypt | Auth and password hashing |
| Gunicorn | Production server |

### Machine Learning (David Omokagbor)
| Technology | Purpose |
| --- | --- |
| PyTorch | Deep learning (NeuralMF, DeepFM) |
| NumPy / Pandas | Data processing |
| Scikit-learn | ML utilities |

### Database
| Technology | Purpose |
| --- | --- |
| MongoDB Atlas | Production database |
| SQLite | Local development |

---

## 📁 Project Structure

```
apple-tv-prototype/
├── frontend/             # React application (Manuel)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page views (Home, Login, Search, etc.)
│   │   └── store/        # State management
│   ├── public/
│   └── index.html
├── backend/              # Flask API (David)
│   ├── app/              # Application modules
│   ├── run.py            # Entry point
│   └── requirements.txt
├── api/                  # ML Recommendation API (David)
│   ├── recommend/        # ML models and checkpoints
│   ├── api.py            # API server
│   └── requirements.txt
└── docs/                 # Documentation
    ├── API_REFERENCE.md
    ├── FRONTEND_INTEGRATION.md
    └── SETUP.md
```

---

## 📊 Dataset

This project uses the **MovieLens 100K** dataset: 943 users, 1,682 movies, and 100,000 ratings — pre-loaded in the database for immediate use.

---

## 👥 Team

| Role | Name | GitHub |
| --- | --- | --- |
| **Frontend** | Manuel Roman | [@OasisView](https://github.com/OasisView) |
| **Backend & ML** | David Omokagbor | [@DavidOmokagbor1](https://github.com/DavidOmokagbor1) |

---

## 📄 License

This project is open source and available under the MIT License.
