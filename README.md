
# Playwright Framework Setup Assistant

A reusable AI assistant skill for creating, configuring, and maintaining Playwright automation frameworks with JavaScript.

## Overview

Playwright Framework Setup Assistant helps QA engineers and developers build maintainable browser automation projects.

It provides practical guidance, reusable templates, examples, and recommended practices for Playwright Test.

## Features

- Playwright framework setup
- JavaScript and CommonJS configuration
- Page Object Model (POM)
- Reusable Playwright fixtures
- Authentication examples
- Environment-based configuration
- HTML test reporting
- GitHub Actions CI workflow
- Security and Git best practices
- Troubleshooting guidance

## Repository structure

```text
playwright-framework-setup-assistant/
├── examples/
│   └── login.example.spec.js
├── templates/
│   ├── .github/
│   │   └── workflows/
│   │       └── playwright.yml
│   ├── fixtures/
│   │   └── test.js
│   ├── pages/
│   │   ├── PageConnexion.js
│   │   └── PageProduits.js
│   ├── tests/
│   │   └── example.spec.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── playwright.config.js
├── SKILL.md
└── README.md
```

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/radjibou-ibrahim/playwright-framework-setup-assistant.git
cd playwright-framework-setup-assistant
```

### 2. Create your project

Copy the contents of the `templates/` directory into your new Playwright project.

Adapt the Page Objects, test examples, configuration, and selectors to your application.

### 3. Install dependencies

```bash
npm install
```

### 4. Install Chromium

```bash
npx playwright install chromium
```

### 5. Configure the application

Copy `.env.example` to `.env` and adapt the values to your application.

Do not commit `.env` or real credentials.

Ensure the required environment variables are loaded by your test environment.

### 6. Run tests

```bash
npm test
```

Run Chromium tests:

```bash
npm run test:chromium
```

Open the HTML report:

```bash
npm run test:report
```

## Architecture

### Page Object Model

Page Objects centralize page locators and interactions to improve reuse and maintainability.

### Fixtures

Custom fixtures provide reusable Page Object instances to tests.

### Authentication

Authentication can be implemented with UI login, API login, or Playwright storageState depending on the application.

### Continuous integration

A GitHub Actions workflow template is available in:

`templates/.github/workflows/playwright.yml`

Adapt the workflow and application URL before using it.

## Security

- Never commit passwords or API keys.
- Keep `.env` out of Git.
- Exclude authentication state files.
- Use GitHub Actions variables and secrets when appropriate.
- Review files before publishing a public repository.

## Important notes

The templates are starting points, not universal configurations.

Application URLs, accessible labels, selectors, authentication flows, and test expectations must be adapted to the target application.

The examples are illustrative and must be adjusted before execution.

## License

To be determined.
