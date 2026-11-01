# Playwright 102 Assignment

This project contains a Playwright test suite for the TestMu AI playwright Playground, executed on LambdaTest across multiple browser and operating system combinations.

## Overview

The suite validates 3 core UI scenarios and runs them across 2 LambdaTest environments, producing a total of 6 test executions:

- Chrome on Windows 10
- Chrome on Linux

## Scenarios covered

1. Simple Form Demo
   - Enter a message
   - Verify the submitted value is displayed in the output area

2. Drag & Drop Sliders
   - Move the slider from the default value of 15 to 95
   - Validate the updated value

3. Input Form Submit
   - Submit the form without required data and confirm validation errors
   - Fill all fields correctly
   - Verify the success message appears

## Tech stack

- Playwright
- TypeScript
- LambdaTest cloud grid
- dotenv for environment configuration

## Prerequisites

Before running the tests, you need:

- Node.js and npm installed
- A LambdaTest account
- Your LambdaTest username and access key

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the sample environment file and add your credentials:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Update `.env` with your LambdaTest values:

   ```env
   LT_USERNAME=your_username
   LT_ACCESS_KEY=your_access_key
   PLAYWRIGHT_MESSAGE=Welcome to TestMu AI
   ```

4. Run the test suite:

   ```bash
   npm test
   ```

## Windows setup

On Windows PowerShell, use:

```powershell
$env:LT_USERNAME="your_username"
$env:LT_ACCESS_KEY="your_access_key"
npm test
```

## LambdaTest configuration

The project uses the LambdaTest Playwright WebSocket endpoint and configures:

- browser: Chrome
- browser version: latest
- build name: `Playwright 102 Assignment`
- test logs enabled
- video, screenshots, and console logs enabled

## Execution summary

- Total Playwright tests: 6
- Total scenarios: 3
- Execution environments: 2

## TestMu Test IDs

- HYPW-2963882-1793529167806-PYV
- HYPW-2963882-1793529162647-DPA
- HYPW-2963882-1793529148821-TGA
- HYPW-2963882-1793529147387-TIF
- HYPW-2963882-1793529123761-PEN
- HYPW-2963882-1793529122033-WVY


> Report details are available in the TestMu HyperExecute dashboard under the Reports tab after execution.

## Notes

This project is designed for cloud-based execution and is suitable for automation workflows, certification exercises, and CI/CD test runs.