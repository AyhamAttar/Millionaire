<div align="center">
  <h1>💰 Who Wants to Be a Millionaire?</h1>
  <p><strong>An interactive quiz game built with modern Angular and Tailwind CSS.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Angular-20+-dd0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/RxJS-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" alt="RxJS" />
  </p>
</div>

<hr/>

## 📖 Table of Contents
- [🚀 Project Overview](#-project-overview)
- [✨ Key Features](#-key-features)
- [💻 Tech Stack](#-tech-stack)
- [📂 Project Structure](#-project-structure)
- [🛠️ Getting Started](#️-getting-started)
- [🧪 Testing & Linting](#-testing--linting)

## 🚀 Project Overview

Welcome to the **Millionaire Quiz Game**! This project is an interactive, single-page application (SPA) clone of the classic "Who Wants to Be a Millionaire?" game. It presents users with a series of multiple-choice questions of increasing difficulty, simulating the tension and excitement of the real show.

The quiz data is loaded dynamically from a local JSON dataset (`public/assets/DB/Millionaire Arabic big data.json`), providing a rich and expansive set of questions.

## ✨ Key Features

- **Dynamic Quiz Interface**: Questions and answers are rendered dynamically based on the current difficulty level.
- **State Management**: Reactive data streams handling the game's state, scores, and active questions using RxJS.
- **Responsive UI**: Beautifully styled using Tailwind CSS, ensuring a great experience across all device sizes.
- **Routing**: Seamless navigation between the game's core screens:
  - **Home Page**: The landing page to start the game.
  - **Main Page**: The active game board where questions are displayed.
  - **Error Page**: A 404 fallback page for incorrect routing.

## 💻 Tech Stack

- **Framework**: Angular 20
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Utility-first framework)
- **Reactivity**: RxJS (Handling asynchronous data streams)
- **Linting & Formatting**: ESLint and Prettier

## 📂 Project Structure

```text
src/
├── app/
│   ├── components/   # Reusable UI components (e.g., question board, lifelines)
│   ├── pages/        # Route components (Home, Main, Error)
│   ├── services/     # DataService (loads DB/Millionaire Arabic big data.json)
│   ├── app.routes.ts # Application routing configuration
├── public/
│   └── assets/
│       └── DB/       # Local JSON database for questions
```

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/)
- [Angular CLI](https://cli.angular.io/) installed globally (`npm install -g @angular/cli`)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/Millionaire.git
   cd Millionaire
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```
   > The application will be available at `http://localhost:4200/`. The server will automatically reload upon code changes.

### Production Build

To compile the application for production deployment:
```bash
npm run build
# or
ng build
```
The build artifacts will be stored in the `dist/` directory.

## 🧪 Testing & Linting

### Code Formatting and Linting
The project strictly uses ESLint for code linting and Prettier for formatting HTML/TypeScript files.
```bash
npm run lint
# or
ng lint
```

### Unit Tests
Execute the unit tests via Karma to ensure everything is functioning correctly:
```bash
npm run test
# or
ng test
```

---

<p align="center">Made with ❤️</p>
