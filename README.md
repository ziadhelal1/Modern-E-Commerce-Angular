# 🛒 Modern E-Commerce Storefront (Angular 19)

[![Angular 19](https://img.shields.io/badge/Angular-19.0-red.svg)](https://angular.io/)
[![Signals](https://img.shields.io/badge/State-Signals-blue.svg)](https://angular.dev/guide/signals)
[![Architecture](https://img.shields.io/badge/Architecture-Standalone-green.svg)](#-architecture-principles)
[![UX](https://img.shields.io/badge/UX-Smooth%20Scroll-orange.svg)](#-key-features)

A **production-grade, reactive storefront** built with **Angular 19**, showcasing **modern Angular architecture**, **Signals-based state management**, and **high-performance UI patterns**.

> ⚡ Includes Payments, Order Tracking, Admin Dashboard, and SSR capabilities.

---

## 🎯 Why This Project?

Most demo projects focus on UI only. This project goes further by demonstrating:

* 🧠 **Scalable Architecture** (Standalone Components & Modular Services)
* ⚡ **High-performance Rendering** (Angular Signals & optimized change detection)
* 🔐 **Production-ready Security Layers** (Guards & Interceptors)
* 🔄 **Reactive Data Flow** (Full lifecycle from API to UI via Signals)

---

## 🏗️ Architecture Principles

### 🧬 Signals-Based State Management

Leverages **Angular Signals** for fine-grained reactivity:

* **Zero Overhead:** Eliminates unnecessary re-renders
* **Reactive Cart:** Instant UI updates
* **Predictable State:** Clean and maintainable logic

---

### 🧭 Intelligent Navigation Engine

* **Intersection Observer API** → Tracks visible sections
* **Silent URL Sync** → Uses `Location.go()` without breaking scroll
* **Sticky Navbar Awareness** → Offset-aware navigation

---

## 🚀 Key Features

### 🔐 Security & Identity

* `AuthService` → JWT lifecycle management
* `AuthGuard` / `AdminGuard` → Role-based access control
* `AuthInterceptor` → Token injection + global error handling

---

### 💳 Commerce & Payments

* 🛍️ Dynamic product listing with filtering
* 🛒 Real-time cart using Signals
* 💳 **PayPal Integration** (secure checkout flow)
* 🧾 **Order History & Tracking**

---

### 📊 Admin & Analytics

* 📈 Sales & performance dashboard
* 📦 Inventory & category management
* 🚚 Order monitoring system

---



## 🛠️ Tech Stack

| Layer         | Technology                   |
| ------------- | ---------------------------- |
| **Framework** | Angular 19 (Standalone APIs) |
| **State**     | Angular Signals              |
| **Security**  | JWT + Guards + Interceptors  |
| **Payments**  | PayPal SDK                   |
| **Styling**   | Bootstrap 5 + SCSS           |
| **Testing**   | Vitest / Angular Testing     |

---

## 🏛️ Project Structure

```text
src/
 ├── app/
 │    ├── components/    → UI (Standalone Components)
 │    ├── services/      → Business Logic (Signals-based)
 │    ├── guards/        → Route Protection
 │    ├── interceptors/  → HTTP Pipeline
 │    ├── directives/    → DOM Enhancements
 │    └── models/        → Interfaces & DTOs
```

---

## 🚦 Getting Started

### Prerequisites

* Node.js (v18+)
* Angular CLI

### Installation

```bash
# Clone repository
git clone https://github.com/ziadhelal1/Modern-E-Commerce-Angular.git

# Install dependencies
npm install

# Run development server
ng serve
```

---

## 👨‍💻 Author

**Ziad Helal**
.NET Backend Developer | Angular Frontend Engineer

* 🔗 GitHub: https://github.com/ziadhelal1
* 💼 LinkedIn: https://www.linkedin.com/in/ziadmohamedhelal/

---

## ⭐ Support

If you find this project useful, consider giving it a **star ⭐** on GitHub — it helps a lot!
