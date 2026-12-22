# Playwright Framework Setup Assistant

A reusable starting point for building and maintaining browser automation projects with **Playwright Test**, **JavaScript**, and **CommonJS**. The repository combines an AI assistant skill, framework templates, and illustrative examples.

> The templates are starting points. Adapt the application URL, selectors, test data, and expected behavior to the application under test.

## What is included

- Playwright Test setup with Chromium
- JavaScript / CommonJS project configuration
- Generic Playwright test and assertion exports
- Page Object Model examples
- Environment-variable loading with `dotenv`
- HTML reporting, screenshots, video, and traces
- Separate configurations for framework tests and examples
- A GitHub Actions workflow template
- The assistant instructions in `SKILL.md`

## Repository structure

```text
playwright-framework-setup-assistant/
├── examples/
│   ├── login.example.spec.js
│   └── pages/
│       ├── PageConnexion.js
│       └── PageProduits.js
├── templates/
│   ├── .github/
│   │   └── workflows/
│   │       └── playwright.yml
│   ├── demo/
│   │   └── index.html
│   ├── fixtures/
│   │   └── test.js
│   ├── tests/
│   │   └── example.spec.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── playwright.config.js
│   └── playwright.examples.config.js
├── SKILL.md
└── README.md
```

## Quick start

### 1. Clone the repository

```bash
git clone https://github.com/radjibou-ibrahim/playwright-framework-setup-assistant.git
cd playwright-framework-setup-assistant/templates
```

### 2. Install dependencies

```bash
npm install
```

This installs the project dependencies and creates or updates `package-lock.json`.

### 3. Install Chromium

```bash
npx playwright install chromium
```

On Linux environments that are missing operating-system libraries, install the browser dependencies with:

```bash
sudo npx playwright install-deps chromium
```

### 4. Configure environment variables

Create your local environment file:

```bash
cp .env.example .env
```

Edit `.env` and set values for the application you are testing. The Playwright configurations load this file through `dotenv`.

Never commit `.env`, real passwords, API keys, or other secrets. The repository's `.gitignore` excludes local environment files while keeping `.env.example` available as a template.

The example login test expects `TEST_USERNAME` and `TEST_PASSWORD`. Use test-only credentials and do not put real credentials in the example file.

## Running tests

Run the framework's default tests:

```bash
npm test
```

Run the default tests explicitly in Chromium:

```bash
npm run test:chromium
```

List the example tests without executing them:

```bash
npm run test:examples -- --list
```

Run the example tests:

```bash
npm run test:examples
```

The example login test requires a running application with a compatible `/login` page and a successful login flow that navigates to a URL containing `dashboard`. Configure `BASE_URL`, `TEST_USERNAME`, and `TEST_PASSWORD` in `.env` before running it. The example is not expected to pass against the included static demo page.

Other useful commands:

```bash
npm run test:headed
npm run test:debug
npm run test:ui
npm run test:report
```

The HTML report is generated in `playwright-report/`. Open it with `npm run test:report` after a test run.

## Configuration

### Main configuration

`playwright.config.js` discovers tests in `tests/`. It configures Chromium, retries in CI, HTML and list reporters, and failure artifacts.

The default `BASE_URL` is `http://localhost:3000`. Set `BASE_URL` in `.env` to the URL of your application. The included test in `tests/example.spec.js` opens the local static file at `demo/index.html`, so it does not require an application server.

### Example configuration

`playwright.examples.config.js` discovers files matching `*.example.spec.js` in the repository-level `examples/` directory. This keeps illustrative examples separate from the default test suite.

When adapting the templates for a new project, copy the examples you need and update their imports and paths to match your chosen project structure.

## Architecture

### Tests

Place the tests that belong to your application in `tests/`. Keep test names descriptive and assert user-visible behavior rather than implementation details.

### Fixtures

`fixtures/test.js` re-exports Playwright's `test` and `expect`. It is intentionally generic. Add project-specific fixtures only when they provide clear reuse.

### Page Object Model

The files in `examples/pages/` demonstrate how to encapsulate page locators and user interactions in Page Object classes. They are illustrative examples, not mandatory pages for every project.

### Environment variables

Use `process.env` to read values loaded from `.env`. Keep secrets out of source code and version control. In CI, configure the required values using the platform's protected variables or secrets.

## Reports and debugging

The main configuration enables:

- List and HTML reporters
- Screenshots on test failure
- Video retained on failure
- Trace collection on the first retry

Use `npm run test:debug` for interactive debugging or `npm run test:ui` to use Playwright's UI mode.

## Continuous integration

A GitHub Actions workflow template is provided at:

`templates/.github/workflows/playwright.yml`

To activate it in a project, place the workflow under the repository-root `.github/workflows/` directory. Review its Node.js version, install commands, target application availability, and `BASE_URL` configuration before relying on it in CI. The template is provided for adaptation; its presence under `templates/` does not activate a workflow in this repository.

## Using the templates in another project

1. Copy the contents of `templates/` into the root of your new project.
2. Copy the example files you want from `examples/` and adapt their paths and imports.
3. Run `npm install` and install the required Playwright browser.
4. Create and configure `.env`.
5. Replace demo assertions and selectors with behavior from your application.
6. Run the tests and review the HTML report.

## Security and good practices

- Use dedicated test accounts and non-production data where possible.
- Never commit credentials, API tokens, or authentication state.
- Keep generated folders such as `node_modules/`, `test-results/`, and `playwright-report/` out of Git.
- Prefer role-, label-, and test-id-based locators where appropriate.
- Keep tests independent and avoid relying on execution order.
- Review and adapt the templates before using them in a real project.

## Current validation scope

The included static demo test has been executed successfully in the development environment. The example login test has been syntax-checked and discovered by its dedicated Playwright configuration, but its end-to-end behavior still needs to be validated against a compatible running application.

## License

To be determined.
