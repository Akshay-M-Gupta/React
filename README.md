# React Quiz App — QuizLab

A reconstructed React and Bootstrap learning project by Akshay Gupta. The original UI source was missing from the repository and its available history; this is a new working implementation, not a recovery of the previous design.

## Aim
Practice frontend fundamentals with interactive multiple-choice questions, answer review and automatic scoring.

## Run locally
Install Node.js and npm, clone this repository, then run:

```bash
npm ci
npm start
```
Open http://localhost:3000. Use `npm run build` for production and `CI=true npm test -- --watchAll=false --runInBand` for tests (in PowerShell set $env:CI='true' first).

## Features
- Five curated frontend questions
- Navigation, progress, score and answer explanations
- React state, Bootstrap and responsive styling

## Verification
Production build and two scoring tests passed in the development environment. A publicly hosted demo has not been verified.

Developer: [Akshay Gupta](https://github.com/Akshay-M-Gupta)

## Working demo screenshot

Captured from the locally running application.

![Working project demo](docs/demo.png)
