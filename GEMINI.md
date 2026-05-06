# Project: Millionaire Quiz Game

## Project Overview

This is a "Who Wants to Be a Millionaire?" quiz game built with Angular. The application presents users with multiple-choice questions of increasing difficulty. The project is structured as a single-page application (SPA) and uses Tailwind CSS for styling.

The core technologies used are:
- **Angular:** A powerful framework for building dynamic web applications.
- **TypeScript:** A typed superset of JavaScript that enhances code quality and maintainability.
- **RxJS:** A library for reactive programming that is used for handling asynchronous data streams.
- **Tailwind CSS:** A utility-first CSS framework for rapid UI development.

The application has the following pages:
- **Home Page:** The landing page of the application.
- **Main Page:** The main quiz interface where questions are displayed.
- **Error Page:** A fallback page for handling incorrect URLs.

The quiz data is loaded from a local JSON file located at `public/assets/DB/Millionaire Arabic big data.json`.

## Building and Running

### Development Server

To start a local development server, run:

```bash
npm start
```

or

```bash
ng serve
```

Navigate to `http://localhost:4200/` to view the application. The app will automatically reload if you change any of the source files.

### Building for Production

To build the project for production, run:

```bash
npm run build
```

or

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

### Running Unit Tests

To run the unit tests, execute:

```bash
npm run test
```

or

```bash
ng test
```

## Development Conventions

### Code Style

The project uses ESLint for code linting. To check the code for linting errors, run:

```bash
npm run lint
```

or

```bash
ng lint
```

The project also uses Prettier for code formatting, with specific rules for HTML files.

### Component Structure

The application follows a standard Angular component structure. Components are organized into modules and are located in the `src/app/components` directory. Pages are located in the `src/app/pages` directory.

### Data Handling

The `DataService` is responsible for fetching the quiz data from the JSON file. It uses Angular's `HttpClient` to make an HTTP request to the local file.

### Routing

The application uses the Angular Router to manage navigation between pages. The routes are defined in the `src/app/app.routes.ts` file.
