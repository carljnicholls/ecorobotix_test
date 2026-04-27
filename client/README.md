# client

## Improvements 
1. ensure debounce all user inputs to prevent multiple submission 
1. separate better components
    1. reuse e.g buttons
    1. separation of concerns 
1. testing 
1. styling consistency. use tailwind theme variables 

## Tradeoffs 
1. moved fast, css is inconstant and does nto always use tailwind themes or variables 
1. i used a lot of flex rather than having mobile/desktop views 

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
npm run build

# Runs the end-to-end tests
npm run test:e2e
# Runs the tests only on Chromium
npm run test:e2e -- --project=chromium
# Runs the tests of a specific file
npm run test:e2e -- tests/example.spec.ts
# Runs the tests in debug mode
npm run test:e2e -- --debug
```
