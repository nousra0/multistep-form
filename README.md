# Multi-Step Form

A Vue.js multi-step form with **Bootstrap 5** and **VeeValidate** (with Yup schemas).

## Features

- **3 steps**: Personal info → Address → Review & Submit
- **Per-step validation** with VeeValidate and Yup
- **Bootstrap 5** for layout and styling
- **Step indicator** with progress (completed steps in green)
- **Back / Next** navigation with data kept between steps

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

## Tech stack

- **Vue 3** (Composition API)
- **Vite**
- **Bootstrap 5**
- **VeeValidate 4** + **@vee-validate/yup** + **Yup**

## Project structure

- `src/App.vue` – root app
- `src/components/MultiStepForm.vue` – step container and progress
- `src/components/steps/` – Step1Personal, Step2Address, Step3Review
- `src/schemas/index.js` – Yup validation schemas per step
