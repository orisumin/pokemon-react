# Pokemon Search Website

A Pokémon Violet base-form catalog built with React and Vite. Search by Pokémon name to find cards showing each Pokémon's image, type, category, height, weight, and abilities. Pokémon data and images are stored locally in the project; no backend or database is required.

## Instructions for Build and Use

1. Clone or download this repository.
2. Open a terminal in the project root (the directory containing `package.json`).
3. Install dependencies:

   ```sh
   npm install
   ```

4. Start the Vite development server:

   ```sh
   npm run dev
   ```

5. Open the local URL printed in the terminal (Vite normally uses `http://localhost:5173`).

## Instructions for using the software:

1. Open the website in a browser.
2. Enter all or part of a Pokémon's name in the search field. Search is case-insensitive and updates the cards as you type.
3. Read the matching Pokémon cards for type, category, height, weight, and abilities.

The type checkboxes are currently presentational and do not filter the cards yet.

## Development Environment

The project uses:

* Node.js and npm
* React 19 and React DOM
* Vite 8 for the development server and production build
* JavaScript with JSX
* CSS

## Useful Websites to Learn More

* React documentation: https://react.dev/learn
* Vite documentation: https://vite.dev/guide/
* Bro Code React tutorial: https://youtu.be/CgkZ7MvWUAA

## Future Work

The following items I plan to fix, improve, and/or add to this project in the future:

* [ ] Connect the type checkboxes to Pokémon filtering.
* [ ] Add image fallbacks and further responsive layout checks.
* [ ] Move Pokémon data into a reusable data file.