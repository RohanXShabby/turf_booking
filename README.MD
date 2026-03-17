# 🚀 Turf Booking System

A comprehensive Full-Stack Turf Booking application built with Node.js, Next.js, Expo, and MongoDB.

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- [Docker & Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [NPM](https://www.npmjs.com/)
- [ADB](https://developer.android.com/tools/adb) (If running on a physical Android device)

## ⚡ Quick Start (Full Stack)

The easiest way to run the entire system is using the integrated control script:

### windows
```powershell
.\run-all.bat
```

This single command will:
1.  **Detect your Local IP**: Automatically configures the environment for mobile connectivity.
2.  **Start Services**: Launches MongoDB, Backend API, and Admin Dashboard via Docker.
3.  **Launch Frontend**: 
    - Automatically opens the **Android App** if a device is connected via USB.
    - Otherwise, opens the **Web App** in your default browser.

---

## 🏗️ System Architecture

| Service | Technology | Access URL |
| :--- | :--- | :--- |
| **Backend API** | Node.js / Express | `http://localhost:5000/api/v1` |
| **Admin Panel** | Next.js | `http://localhost:3000` |
| **Mobile/Web** | Expo / React Native | `http://localhost:8081` |
| **Database** | MongoDB | `mongodb://localhost:27017` |

---

## 📂 Project Structure

- `apps/backend`: Express API handling logic, bookings, and users.
- `apps/admin`: Next.js dashboard for turf owners and system admins.
- `apps/frontend`: Expo-based mobile and web application for customers.
- `apps/website`: Public-facing marketing website.

## 🛠️ Management Commands (via run-all.bat)

The `run-all.bat` script also provides options for:
- **Stop All Services**: Safely shut down all Docker containers.
- **View Live Logs**: Monitor backend and admin panel output in real-time.
- **Reset Database**: Wipes current MongoDB data and restarts fresh.
- **System Clean**: Prunes unused Docker resources to free up space.

---

## 📝 Development

If you prefer to run services manually:

**Backend:**
```bash
cd apps/backend
npm install
npm run dev
```

**Admin:**
```bash
cd apps/admin
npm install
npm run dev
```

**Frontend:**
```bash
cd apps/frontend
npm install
npx expo start
```
