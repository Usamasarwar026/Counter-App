# Counter App

A simple, fully responsive counter application built with **React** and **Redux Toolkit**, featuring smooth UI interactions and a zero-floor safeguard to prevent negative values.

## Live Demo

[View Live App](https://usama-counter-app.vercel.app)

## Features

- **Increment / Decrement / Reset** counter functionality
- **Zero-floor safeguard** — counter value never goes below 0
- **Global state management** using Redux Toolkit
- **Fully responsive design** — works seamlessly from small mobile screens to large desktops using fluid `clamp()` based sizing
- **Disabled state** on the decrement button when counter reaches 0
- Clean, modern UI with smooth hover and active transitions
- Icon-based buttons using `react-icons`

## Tech Stack

- **React** – UI library
- **Redux Toolkit** – State management
- **React Icons** – Button icons (`MdAdd`, `FiMinus`, `GrPowerReset`)
- **CSS3** – Responsive styling with `clamp()`, flexbox, and media queries

## How It Works

The counter's state (`value`) is managed globally through a Redux slice (`counterSlice.js`) with three reducers:

- `increment` — increases the value by 1
- `decrement` — decreases the value by 1, but only if the current value is greater than 0
- `reset` — resets the value back to 0

The `Counter` component reads the current value using `useSelector` and dispatches actions using `useDispatch` in response to button clicks.

## Responsive Design

The UI adapts fluidly across screen sizes using:

- `clamp()` for fluid font sizes and button padding
- `max-width` and `flex-wrap` to prevent overflow on smaller screens
- A dedicated media query breakpoint for very small devices (≤ 380px)

## Installation & Setup

1. Clone the repository
   ```bash
   git clone https://github.com/Usamasarwar026/Counter-App.git
   ```
2. Navigate to the project directory
   ```bash
   cd Counter-App
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Start the development server
   ```bash
   npm start
   ```

## Author

**Muhammad Usama Sarwar**

