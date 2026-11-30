# Omni Engine Studio

**Omni Engine Studio** is a lightweight, modular React + TypeScript workspace built on Vite for configuring, inspecting, and executing decoupled client-side engine workflows in the browser.

## Architecture

The codebase separates execution logic from presentation so developers can extend or swap engine modules without rewriting UI boilerplate:

- `src/engine/` — Core runtime logic, state transitions, and execution pipeline
- `src/types/` — Strict TypeScript interfaces and schema definitions
- `src/data/` — Default presets, configuration payloads, and structured datasets
- `src/components/` — Modular React studio controls and real-time inspection views

## Quick Start

```bash
git clone [https://github.com/daveyyxx/omni-engine-studio.git](https://github.com/daveyyxx/omni-engine-studio.git)
cd omni-engine-studio
npm install
npm run dev

