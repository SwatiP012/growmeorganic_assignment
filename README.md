# GrowMeOrganic Assignment

This project is a React application built using Vite and TypeScript.  
It implements a data table using PrimeReact DataTable and consumes the Art Institute of Chicago API.

# Features

- Server-side pagination using the Art Institute of Chicago API
- Displays artwork data including title, origin, artist details, and dates
- Row selection with checkboxes
- Selection persists when navigating between pages
- Custom option to select N rows from the current page
- No prefetching of data from other pages

# Tech Stack

- React
- TypeScript
- Vite
- PrimeReact

# Pagination Logic

Data is fetched page by page from the API.  
Only the current page data is stored in memory.

# Selection Logic

Selected rows are tracked using artwork IDs.  
Selection is preserved across page navigation without fetching or storing rows from other pages.

# Setup Instructions

1. Clone the repository
2. Install dependencies using `npm install`
3. Run the project using `npm run dev`

