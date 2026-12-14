# Bestell App | BurgerHouse
A responsive food ordering application developed as part of the
Frontend Development training at Developer Akademie.

## Live Demo
https://joystrobl.developerakademie.net/bestell-app/

## About the Project
BurgerHouse is a fictional restaurant offering burgers, pizza
and salads. The application allows users to browse the menu,
add dishes to their basket, adjust quantities and simulate
an order.
The design is based on a provided Figma template.

## Features
- Responsive design for desktop, tablet and smartphone
- Dynamic rendering of dishes and categories
- 12 dishes across three food categories
- Interactive shopping basket
- Increase and decrease item quantities
- Remove individual dishes from the basket
- Automatic subtotal and total price calculation
- Automatic delivery fee calculation
- Stable basket item order and scroll position
- Sticky desktop basket
- Animated mobile basket dialog
- Dynamic basket counter
- Animated order confirmation
- Automatic basket reset after ordering
- Locally hosted fonts and image assets

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript
- Git
- GitHub
- Figma
- FileZilla
No external JavaScript frameworks or libraries are required.

## Project Structure
    bestell-app/
    ├── assets/
    │   ├── fonts/
    │   ├── icons/
    │   └── img/
    ├── scripts/
    │   ├── db.js
    │   └── template.js
    ├── styles/
    │   ├── assets.css
    │   ├── basket.css
    │   ├── dialog.css
    │   ├── fonts.css
    │   ├── footer.css
    │   ├── navigation.css
    │   └── standard.css
    ├── .gitignore
    ├── index.html
    ├── script.js
    ├── style.css
    └── README.md

## Code Organization
- `index.html`: Basic page structure and initialization
- `script.js`: Application logic, basket management and calculations
- `scripts/db.js`: Dish data, categories and delivery costs
- `scripts/template.js`: Reusable HTML templates
- `style.css`: Main layout and responsive design
- `styles/`: Modular stylesheets for individual components

## Getting Started
1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser or use Live Server.
No additional dependencies or installation steps are required.

## Project Scope
This application is a frontend demonstration.
Orders are simulated. No actual payments are processed,
and no backend or external ordering service is connected.

## Author
Joy Strobl
