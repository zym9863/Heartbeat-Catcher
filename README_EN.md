# Heartbeat Catcher

English | [简体中文](./README.md)

Heartbeat Catcher is a web application designed to help users discover and enhance their personal charm. Through scientific assessments and interactive exercises, users can understand their charm type, master effective social skills, and present their best selves in various situations.

## Features

- **Charm Type Assessment**: Discover your charm traits and style through a scientific questionnaire
- **Personalized Recommendations**: Receive targeted advice and exercise plans based on assessment results
- **Scenario Simulation Exercises**: Practice social skills in realistic scenarios with immediate feedback
- **Progress Tracking**: Record your practice history and improvements

## Technology Stack

- **Frontend Framework**: Vue 3 + TypeScript
- **Build Tool**: Vite
- **UI Component Library**: Element Plus
- **State Management**: Pinia
- **Router**: Vue Router
- **Styling**: SCSS

## Project Structure

```
src/
├── App.vue          # Main application component
├── main.ts          # Application entry point
├── components/      # Common components
├── views/           # Page view components
│   ├── HomeView.vue           # Home page
│   ├── AssessmentView.vue     # Assessment page
│   ├── ResultView.vue         # Assessment results page
│   ├── ScenarioView.vue       # Scenario exercise page
│   └── ScenarioResultView.vue # Scenario results page
├── router/          # Router configuration
├── data/            # Data models and static data
│   ├── assessmentData.ts      # Assessment questions and charm type data
│   └── scenarioData.ts        # Scenario simulation data
└── style.css        # Global styles
```

## Development Guide

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```
