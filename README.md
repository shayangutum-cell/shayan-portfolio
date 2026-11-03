# Shayan Ali – Full-Stack Developer Portfolio Website

A modern, high-performance Full-Stack Developer Portfolio built with **React.js**, **Tailwind CSS**, **Framer Motion**, and **Django REST Framework**.

The website faithfully recreates the visual style, frosted glassmorphism, glowing ambient lighting, and layout of the reference design, while delivering full responsiveness across desktop, tablet, and mobile devices.

---

## 🌟 Key Features

- **Reference Design Alignment**:
  - Deep midnight background (`#060B18`) accented with vibrant blue, cyan, and violet glowing ambient orbs.
  - Frosted glassmorphism cards (`backdrop-blur-xl`, subtle cyan/blue borders, inner reflections).
  - Floating pill-like navigation bar with stylized brand mark and active section indicators.
  - Impressive Hero section featuring glowing 3D spherical profile card, interactive call-to-actions, and social links.
  - Signature dual split layout for **About Me** and **My Skills** in the exact required order:
    1. Python
    2. React.js
    3. C++
    4. Tailwind CSS
    5. GitHub
    6. Problem Solving
  - Dedicated **Academic Background** section highlighting Computer Science studies at Karakoram International University (KIU).
  - Modern **Services Section** covering Frontend, React, Backend, Django, AI Integration, and Website Development.
  - **Dynamic Projects Showcase** loading real-time from Django REST APIs with detailed preview modals.
  - **Interactive Contact Form** connected directly to the Django backend (`/api/contact/`) with real database persistence, validation feedback, and spam honeypot protection.

- **Integrated Admin Dashboard & Live Client Monitoring (`/#admin` or `/admin`)**:
  - **Profile Picture (Avatar) System**: Upload, preview, and update your personal photo directly from the Admin Dashboard; immediately displayed inside the glowing 3D sphere card in the Hero section on the client-facing website.
  - **Live Client Monitoring & Telemetry**: Real-time stats on total visitor traffic, unique IP addresses, CV downloads counter, and live visitor page streams.
  - **CV / Resume Upload**: Upload latest CV files (PDF, DOC, DOCX) directly from the dashboard; immediately powers the "Download CV" action across the portfolio.
  - **Social Links Management**: Instant control over LinkedIn URL, YouTube Channel URL, GitHub Profile URL, Email, and Location.
  - **Skills Management**: Add new skills, edit names, pick icons (Python, React, C++, Tailwind, Docker, etc.), re-order display sequence, and remove outdated skills.
  - **Projects Showcase Manager**: Full CRUD for projects—add title, description, technology tags, GitHub & Live Demo links, image URLs, and feature toggles.
  - **Services Manager**: Customize the 6 service offerings in real-time.
  - **Client Inquiries & Message Center**: Review incoming contact form submissions, mark as read/unread, inspect client IP and timestamp, and reply via pre-filled email.
  - **Security & Authentication**: Dedicated admin sign-in with password update feature and direct access to Django Admin (`/admin/`).
  - **Default Credentials**: Username: `admin` | Password: `admin123`.

- **Centralized Profile Configuration**:
  - All personal details, navigation, bio, and social links are synchronized between the React frontend and Django REST APIs.
  - Full admin management via the new frontend Admin Dashboard (`/#admin`) and Django Admin (`/admin/`).

---

## 📁 Project Architecture

```
shayan-protfolio/
├── frontend/                     # React Single-Page Application
│   ├── public/
│   │   └── favicon.svg           # Stylized 'S' emblem favicon
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   │   ├── BrandLogo.jsx     # Stylized gradient 'S' brand mark
│   │   │   ├── SkillIcon.jsx     # Colorful tech badge icons
│   │   │   ├── SocialIcons.jsx   # SVG social media icons
│   │   │   └── ProjectModal.jsx  # Interactive project preview modal
│   │   ├── config/
│   │   │   └── profile.js        # Centralized profile & personal info configuration
│   │   ├── sections/             # Modular portfolio sections
│   │   │   ├── Navbar.jsx        # Floating glassmorphic header
│   │   │   ├── Hero.jsx          # Hero section with 3D profile sphere
│   │   │   ├── AboutSkillsSection.jsx # Split About Me & Skills grid
│   │   │   ├── EducationSection.jsx   # KIU academic background timeline
│   │   │   ├── ServicesSection.jsx    # 6 core developer services
│   │   │   ├── ProjectsSection.jsx    # Dynamic project cards
│   │   │   ├── ContactSection.jsx     # Get in touch banner & real contact form
│   │   │   └── Footer.jsx        # Footer & scroll-to-top button
│   │   ├── services/
│   │   │   └── api.js            # Fetch client for Django REST APIs
│   │   ├── App.jsx               # Main application container
│   │   ├── index.css             # Tailwind directives & glassmorphism utilities
│   │   └── main.jsx              # React DOM entry point
│   ├── tailwind.config.js        # Tailwind CSS theme & custom glowing shadows
│   └── package.json
│
└── backend/                      # Django REST API Backend
    ├── config/                   # Project configuration
    │   ├── settings.py           # CORS, database, static & media settings
    │   ├── urls.py               # API route definitions
    │   └── wsgi.py
    ├── core/                     # Core app (About, Skills, Services)
    │   ├── models.py             # About, Skill, Service database models
    │   ├── serializers.py        # DRF serializers
    │   ├── views.py              # API viewsets
    │   ├── admin.py              # Django admin registrations
    │   └── management/commands/
    │       ├── seed_portfolio.py # Populates database with profile data
    │       └── create_admin.py   # Initializes default superuser
    ├── projects/                 # Projects app
    │   ├── models.py             # Project database model
    │   ├── serializers.py        # ProjectSerializer
    │   └── views.py              # GET /api/projects/ and /api/projects/<id>/
    ├── contact/                  # Contact messages app
    │   ├── models.py             # ContactMessage database model
    │   ├── serializers.py        # Input validation & spam honeypot
    │   └── views.py              # POST /api/contact/
    ├── requirements.txt          # Python dependencies
    ├── .env.example              # Environment variables template
    ├── .env                      # Local configuration
    └── manage.py
```

---

## 🚀 Quick Start Guide

### ⚡ Single Command Startup (Both Frontend & Backend)
You can start both the Django backend and Vite frontend simultaneously from the project root in a single terminal:

```bash
npm run start:all
```
*(or `npm run dev:all` / double-click `run_servers.bat`)*

- **Frontend (Vite)**: `http://localhost:5173`
- **Backend API (Django)**: `http://127.0.0.1:8000`
- **Admin Dashboard**: `http://localhost:5173/admin`
- Press `Ctrl + C` in your terminal to shut down both servers cleanly at once.

---


### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **Python** (v3.10+ recommended)

---

### 2. Backend Setup (Django)

1. Open a terminal in the `backend/` directory:
   ```bash
   cd backend
   ```

2. Activate the virtual environment:
   - **Windows PowerShell**:
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - **Linux / macOS**:
     ```bash
     source venv/bin/activate
     ```

3. (Optional if needed) Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Apply database migrations:
   ```bash
   python manage.py migrate
   ```

5. Seed the database with Shayan's profile, skills, and projects:
   ```bash
   python manage.py seed_portfolio
   ```

6. Start the Django development server:
   ```bash
   python manage.py runserver 127.0.0.1:8000
   ```
   Backend will be running at: `http://127.0.0.1:8000/`

---

### 3. Frontend Setup (React + Vite)

1. Open a new terminal in the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. (Optional if needed) Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Frontend will be available at: `http://127.0.0.1:5173/`

4. To build for production:
   ```bash
   npm run build
   ```

---

## 🛠 Django Admin Credentials

A default superuser is already configured for managing the portfolio content:
- **URL**: `http://127.0.0.1:8000/admin/`
- **Username**: `admin`
- **Password**: `admin123`

You can edit About information, add/reorder Skills, manage Projects, add Services, and view submitted Contact Messages directly from the Admin dashboard.

---

## 📡 REST API Reference

| Endpoint | Method | Description |
| :--- | :---: | :--- |
| `/api/about/` | `GET` | Retrieve profile information, bio, education, and social links |
| `/api/skills/` | `GET` | Retrieve list of skills in exact configured display order |
| `/api/services/` | `GET` | Retrieve list of offered development services |
| `/api/projects/` | `GET` | Retrieve all projects (supports `?featured=true`) |
| `/api/projects/<id>/` | `GET` | Retrieve details for a specific project |
| `/api/contact/` | `POST` | Submit a contact form message (validates inputs & checks spam honeypot) |

---

## ⚙️ Centralized Configuration

All static profile information can also be edited in one single file:
👉 `frontend/src/config/profile.js`

If the Django backend is offline, the React frontend gracefully falls back to this configuration, ensuring the portfolio website never breaks.

---

## 🔒 Security & Code Standards

- **Spam Protection**: The contact form features a hidden honeypot field (`website_url`) that blocks automated bots without requiring annoying CAPTCHAs.
- **CORS Configured**: Secure origins configured for frontend development and production URLs.
- **Input Sanitization**: Django REST serializers strictly validate length, format, and required fields before saving to the database.
- **Environment Variables**: Managed using `python-dotenv` with `.env.example` provided for production secrets.
