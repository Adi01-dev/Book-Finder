# Book Finder

A simple web application built using **React + TypeScript** and **Tailwind CSS** for searching books from the Open Library API.

## Features

- Search books by title
- Shows book cover images, titles, authors, and first published year
- Loading and error states
- Responsive design with Tailwind CSS

## Tech Stack

- React (TypeScript)
- Vite
- Tailwind CSS
- Open Library API (`https://openlibrary.org/search.json?title={bookTitle}`)

## How to Run

1. Clone or fork this repository.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open your browser to `http://localhost:5173` (default Vite port).

## Deployment

Hosted live at: [https://s6jn37-5173.csb.app/](https://s6jn37-5173.csb.app/)

## File Structure

- `src/App.tsx`: Main application component
- `src/index.css`: Tailwind CSS directives
- `tailwind.config.js`, `postcss.config.js`: Configuration files
- `public/index.html`: Main HTML entry

## API Reference

- **Open Library Search API**  
  Endpoint: `https://openlibrary.org/search.json?title={bookTitle}`  
  No authentication required.

## Notes

- Types for book data are defined in `App.tsx` for strict type checking.
- You can change the result limit by modifying `.slice(0, 20)` in the API response.
- Styling uses Tailwind utility classes for a modern, responsive look.
- To customize theme/colors, edit `tailwind.config.js`.

## Credits

- [Open Library](https://openlibrary.org/)
- [Tailwind CSS](https://tailwindcss.com/)
