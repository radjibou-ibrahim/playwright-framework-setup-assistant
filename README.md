# Playwright Framework Setup Assistant

A reusable starting point for building and maintaining browser automation projects with **Playwright Test**, **JavaScript**, and **CommonJS**.

This repository combines an AI assistant skill (`SKILL.md`) with self-contained Playwright framework templates and illustrative examples.

> The templates are starting points. Adapt the application URL, selectors, test data, and expected behavior to the application under test.

## What is included

- Playwright Test setup with Chromium
- JavaScript / CommonJS project configuration
- Reusable test fixtures
- Page Object Model examples
- Environment-variable loading with `dotenv`
- HTML reporting, screenshots, video, and traces
- Separate configurations for framework tests and examples
- A GitHub Actions workflow template
- AI assistant instructions in `SKILL.md`

## Prerequisites

- Node.js 20 or later
- npm
- Git
- An AI coding assistant that can read and follow Markdown instructions (optional, for using `SKILL.md`)

## Repository structure

```text
playwright-framework-setup-assistant/
├── templates/
│   ├── .github/
│   │   └── workflows/
│   │       └── playwright.yml
│   ├── demo/
│   │   ├── index.html
│   │   └── server.js
│   ├── examples/
│   │   ├── login.example.spec.js
│   │   ├── products.example.spec.js
│   │   └── playwright.examples.config.js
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
│   ├── package-lock.json
│   └── playwright.config.js
├── SKILL.md
├── README.md
└── LICENSE
```

## Quick start

### 1. Clone the repository

```bash
git clone https://github.com/radjibou-ibrahim/playwright-framework-setup-assistant.git
cd playwright-framework-setup-assistant/templates
```

### 2. Install dependencies

```bash
npm ci
```

This installs the exact dependency versions recorded in `package-lock.json`.

### 3. Install Chromium

```bash
npx playwright install chromium
```

On Linux environments that are missing operating-system libraries:

```bash
sudo npx playwright install-deps chromium
```

### 4. Configure environment variables

Create your local environment file:

```bash
cp .env.example .env
```

Edit `.env` and set values for the application you are testing.

The example login test expects `TEST_USERNAME` and `TEST_PASSWORD`. Use test-only credentials. Page selectors and accessible labels are defined in the Page Objects rather than `.env`.

Never commit `.env`, real passwords, API keys, or other secrets.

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

The example login test requires a running application with a compatible `/login` page and a successful login flow that navigates to a URL containing `dashboard`. The products example requires a compatible `/products` page with the expected product heading, product list, and cart counter test IDs.

Configure `BASE_URL`, `TEST_USERNAME`, and `TEST_PASSWORD` in `.env` before running it.

The example login test is not expected to pass against the included static demo page.

Other useful commands:

```bash
npm run test:headed
npm run test:debug
npm run test:ui
npm run test:report
```

The HTML report is generated in `playwright-report/`.

## Using the AI assistant skill

`SKILL.md` contains instructions for an AI assistant to help create, configure, improve, and troubleshoot a Playwright automation framework.

### Basic usage

1. Open or clone this repository.
2. Provide `SKILL.md` to your AI coding assistant as project instructions.
3. Ask the assistant to help set up or improve a Playwright JavaScript project.
4. Let the assistant inspect the existing project before proposing changes.
5. Review generated changes and execute the relevant tests.

### Using the skill with different assistants

The skill is written as a Markdown instruction file and can be adapted to assistants such as:

- Claude Code
- Cursor
- GitHub Copilot
- OpenAI Codex
- Other AI coding assistants that support project instructions or custom Markdown guidance

The exact installation method depends on the assistant. Place or reference `SKILL.md` according to the instruction-file mechanism supported by your tool.

Do not assume that every assistant automatically discovers or executes this file.

## Configuration

### Main configuration

`playwright.config.js` discovers tests in `tests/`. It configures Chromium, retries in CI, HTML and list reporters, and failure artifacts.

The default demo tests use `http://127.0.0.1:3000`. Playwright starts the small Node.js HTTP server in `demo/server.js` automatically through the `webServer` configuration and waits for it to become available. The server serves `demo/index.html` at `/` and returns HTTP 404 for unknown routes.

### Example configuration

`examples/playwright.examples.config.js` discovers files matching `*.example.spec.js` in the `examples/` directory.

This keeps illustrative examples separate from the default test suite. The login and products examples require a compatible application under test; they are not expected to pass against the included static demo page.

## Architecture

### Tests

Place application tests in `tests/`. Use descriptive test names and assert user-visible behavior rather than implementation details.

### Fixtures

`fixtures/test.js` re-exports Playwright's `test` and `expect`. Add project-specific fixtures only when they provide clear reuse.

### Page Object Model

The files in `pages/` demonstrate how to encapsulate page locators and user interactions in Page Object classes.

They are illustrative examples, not mandatory pages for every project.

### Environment variables

Use `process.env` to read values loaded from `.env`.

Keep secrets out of source code and version control. In CI, configure required values using protected variables or secrets.

## Reports and debugging

The main configuration enables:

- An automatically started local demo server
- Explicit test, assertion, action, and navigation timeouts
- A dedicated `test-results/` output directory
- List and HTML reporters
- Screenshots on test failure
- Video retained on failure
- Trace collection on the first retry

Use:

```bash
npm run test:debug
npm run test:ui
npm run test:report
```

## Continuous integration

A GitHub Actions workflow template is provided at:

`templates/.github/workflows/playwright.yml`

To activate it in another project, place the workflow under the repository-root `.github/workflows/` directory.

Review its Node.js version, install commands, target application availability, and `BASE_URL` configuration before relying on it in CI.

Its presence under `templates/` does not activate a workflow in this repository.

## Using the templates in another project

The `templates/` directory is designed to be copied as a self-contained starting point.

1. Copy the entire contents of `templates/` into the root of your new project.
2. Keep the directory structure unchanged.
3. Run `npm ci`.
4. Install Chromium with `npx playwright install chromium`.
5. Create `.env` from `.env.example`.
6. List the example tests with `npm run test:examples -- --list`.
7. Adapt the example login test, Page Objects, selectors, and test data.
8. Run the tests and review the HTML report.

The example login test requires a compatible application and valid test credentials before it can be executed successfully.

## Security and good practices

- Use dedicated test accounts and non-production data where possible.
- Never commit credentials, API tokens, or authentication state.
- Keep generated folders such as `node_modules/`, `test-results/`, and `playwright-report/` out of Git.
- Prefer role-, label-, and test-id-based locators where appropriate.
- Keep tests independent and avoid relying on execution order.
- Review and adapt the templates before using them in a real project.

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a branch for your changes.
3. Make focused changes and update the documentation when necessary.
4. Run the relevant tests.
5. Submit a pull request describing the changes and validation performed.

Please avoid including real credentials, personal data, or other secrets in issues and pull requests.

## Current validation scope

The included static demo test has been executed successfully in the development environment.

The example login test has been discovered by its dedicated Playwright configuration and in an independent copy of the `templates/` directory.

Its end-to-end behavior still needs to be validated against a compatible running application.

## License

This project is distributed under the MIT License. See the [LICENSE](LICENSE) file for details.
