# PlateWise — Canteen Budget Meal Planner

A responsive front-end project that suggests practical campus meal combinations based on a student's daily food budget and preferences.

## Live demo
After publishing with GitHub Pages, your live URL will look like:
`https://YOUR-USERNAME.github.io/canteen-budget-meal-planner/`

## Features
- Daily budget input with a quick slider (₹30–₹300+).
- Dietary preferences: anything, vegetarian, vegan, and eggetarian.
- Optional priorities: higher protein, lighter meals, and less spicy food.
- Meal suggestions for morning, midday, and evening.
- Estimated total, remaining budget, progress bar, and balance indicator.
- Responsive layout for mobile and desktop.
- No API key, server, or installation required.

## Run locally
Download or clone this repository, then open `index.html` in a browser. For a local development server, use the VS Code Live Server extension.

## Publish on GitHub Pages
1. Create a new **public** repository named `canteen-budget-meal-planner`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then click **Save**.
6. Wait a minute or two and open the Pages URL shown in Settings → Pages.

## Customize the menu
Edit the `foods` array near the top of `script.js`. Each food item has:
- `name`, `price`, `icon`, `type`, `protein`, `light`, `spicy`
- `category`, `desc`, and `tags`

Prices are sample estimates in INR, not verified prices from a particular campus canteen. Update them to match your campus menu.

## Tech stack
HTML5 · CSS3 · Vanilla JavaScript

## Project note
The planner uses a small sample menu and a rule-based scoring approach. It is an educational planning aid, not medical or individualized nutrition advice.
