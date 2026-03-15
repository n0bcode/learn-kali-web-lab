# AGENTS.md: AI Agent Instructions

This document provides instructions and guidelines for AI agents working in this repository. Adhering to these conventions is crucial for maintaining code quality and consistency.

## Project Overview

This is a web application with a React/TypeScript frontend and a Python/FastAPI backend. The application is an **intentionally vulnerable lab** for security education purposes. Do not "fix" the vulnerabilities (e.g., SQL Injection, XSS) unless specifically instructed to.

---

## Backend (Python/FastAPI)

The backend code is located in the `/backend` directory.

### Setup

1.  **Navigate to the backend directory:** `cd backend`
2.  **Install dependencies into the virtual environment:** `venv/bin/pip install -r requirements.txt`

### Commands

-   **Run Linter:**
    ```bash
    # From the 'backend' directory
    ./venv/bin/flake8 .
    ```

-   **Run Tests:**
    -   **Run all tests:**
        ```bash
        # From the 'backend' directory
        ./venv/bin/pytest
        ```
    -   **Run a single test file:**
        ```bash
        # From the 'backend' directory
        ./venv/bin/pytest tests/test_containers.py
        ```
    -   **Run a single test function by name:**
        ```bash
        # From the 'backend' directory
        ./venv/bin/pytest tests/test_containers.py::test_get_available_targets
        ```

-   **Run Development Server:**
    ```bash
    # From the 'backend' directory
    ./venv/bin/uvicorn main:app --reload --host 0.0.0.0 --port 8000
    ```

### Code Style & Conventions

-   **Formatting:** Follows PEP 8. Using an autoformatter like `black` is recommended for consistency.
-   **Imports:** Group imports in the following order, separated by a blank line:
    1.  Standard library (e.g., `os`, `sys`, `subprocess`)
    2.  Third-party libraries (e.g., `fastapi`, `docker`, `pydantic`)
    3.  Local application modules (e.g., `from database import get_db`)
-   **Typing:** Use type hints for all function signatures, including arguments and return values.
-   **Naming:**
    -   `snake_case` for variables, functions, and module filenames.
    -   `PascalCase` for classes.
-   **Error Handling:**
    -   Use the centralized exception handler in `main.py` for unexpected (500) server errors. **Do not** add generic `try...except Exception` blocks in routers.
    -   For predictable client-side errors (e.g., invalid ID, item not found), raise `fastapi.HTTPException` with a specific 4xx status code and detail message.
-   **Database:**
    -   Database sessions must be managed via the `Depends(get_db)` dependency. This ensures connections are properly opened and closed for each request. Do not manage connections manually in endpoint functions.

---

## Frontend (React/TypeScript)

The frontend code is located in the `/src` directory.

### Setup

1.  **Navigate to the project root directory.**
2.  **Install dependencies:** `npm install`

### Commands

-   **Run Development Server:**
    ```bash
    npm run dev
    ```
-   **Build for Production:**
    ```bash
    npm run build
    ```
-   **Type Checking:**
    ```bash
    # tsc is a devDependency
    npx tsc --noEmit
    ```

### Code Style & Conventions

-   **Formatting:** Using Prettier is highly recommended.
-   **State Management:** Use standard React hooks (`useState`, `useEffect`, `useContext`).
-   **Styling:** The project uses Tailwind CSS. Use `clsx` for conditionally applying classes.
-   **Components:** Always use functional components with hooks. Avoid class components.
-   **Naming:**
    -   `camelCase` for variables and functions.
    -   `PascalCase` for component filenames (`MyComponent.tsx`) and the components themselves.
    -   `PascalCase` for type and interface definitions (e.g., `interface UserProfile { ... }`).

---

## Git & Commits

-   **Branching:** Create a new branch for each new feature, bug fix, or refactoring task.
-   **Commit Messages:** Follow the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification. This is crucial for automated versioning and changelog generation.
    -   **`feat:`** for a new feature.
    -   **`fix:`** for a bug fix.
    -   **`docs:`** for documentation-only changes.
    -   **`style:`** for code style changes (e.g., formatting).
    -   **`refactor:`** for code changes that neither fix a bug nor add a feature.
    -   **`test:`** for adding or refactoring tests.
    -   **`chore:`** for build process or auxiliary tool changes (e.g., updating dependencies).

-   **Example Commits:**
    -   `feat: Add user login endpoint`
    -   `fix: Correctly handle database connection closing`
    -   `docs: Update API documentation for container routes`
    -   `refactor: Simplify exception handling with a global handler`
    -   `test: Add unit tests for the LFI endpoint`
