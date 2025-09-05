# Code Review Guidelines

This document outlines the best practices for code reviews. It is intended to be used as a reference by both human reviewers and AI assistants like Claude to ensure high-quality, secure, and maintainable code.

## 1. Security

Security is the top priority. All code must be reviewed for potential vulnerabilities before being merged.

- **No Hardcoded Secrets:** Ensure that no API keys, passwords, or other secrets are hardcoded. Check for environment variables or a secure secret management system.
- **Input Validation:** All user-provided input must be validated and sanitized to prevent injection attacks (e.g., SQL injection, XSS).
- **Authentication and Authorization:** Verify that proper authentication and authorization checks are in place for all sensitive operations.
- **Dependency Security:** Check for known vulnerabilities in third-party libraries and dependencies. Use tools like `npm audit` or `snyk`.
- **Secure Headers:** For web applications, ensure that security headers (e.g., Content-Security-Policy, X-Frame-Options) are properly configured.

## 2. Performance

Code should be efficient and performant to provide a good user experience and minimize resource consumption.

- **Efficient Algorithms and Data Structures:** Review the choice of algorithms and data structures. Ensure they are appropriate for the problem and scale well.
- **Database Queries:** Check for inefficient database queries. Look for N+1 query problems and ensure that indexes are used effectively.
- **Memory Management:** Be mindful of memory usage. Avoid memory leaks and unnecessary memory allocations.
- **Asynchronous Operations:** Ensure that asynchronous operations are handled correctly to avoid blocking the main thread.
- **Bundle Size:** For frontend applications, be conscious of the bundle size. Avoid including large, unnecessary libraries.

## 3. Maintainability and Readability

Code should be easy to read, understand, and modify.

- **Clear and Consistent Naming:** Use clear, descriptive, and consistent names for variables, functions, and classes.
- **Modularity and Single Responsibility:** Functions and classes should be small and have a single, well-defined responsibility.
- **Don't Repeat Yourself (DRY):** Avoid duplicated code. Use functions or classes to encapsulate reusable logic.
- **Comments and Documentation:** Add comments to explain complex or non-obvious code. Ensure that public APIs are well-documented.
- **Code Formatting:** Adhere to the project's established code formatting and style guide. Use a linter and formatter to enforce consistency.

## 4. Testing

All new code should be accompanied by tests to ensure correctness and prevent regressions.

- **Unit Tests:** All new functions and classes should have comprehensive unit tests that cover the main logic and edge cases.
- **Integration Tests:** For features that involve multiple components, add integration tests to ensure they work together correctly.
- **End-to-End Tests:** For critical user flows, consider adding end-to-end tests to simulate real user interactions.
- **Test Coverage:** While 100% test coverage is not always practical, strive for a high level of coverage for all new code.
- **Tests are Readable:** Tests should be easy to read and understand, serving as a form of documentation for the code.

## 5. Accessibility

For user-facing applications, ensure that the user interface is accessible to people with disabilities.

- **Semantic HTML:** Use semantic HTML elements (`<nav>`, `<main>`, `<button>`, etc.) to provide meaning and structure.
- **Image Alt Text:** All images must have descriptive `alt` attributes.
- **Keyboard Navigation:** Ensure that all interactive elements are focusable and usable with a keyboard.
- **Color Contrast:** Check that text and background colors have sufficient contrast.
- **ARIA Attributes:** Use ARIA attributes where necessary to provide additional information to assistive technologies.

