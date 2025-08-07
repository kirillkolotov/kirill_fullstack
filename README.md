# Movie Watchlist API

A REST API to manage a personal movie watchlist using a local JSON file for data storage.

---

## Installation

1.  Navigate to the project directory: `cd project-folder`
2.  Install dependencies: `npm install`

---

## Usage

Run the server in development mode:

`npm run dev`

The server will run on the port specified in the `.env` file (default: 5000).

---

## API Endpoints

### Create a new movie
*   **POST** `/api/movies`
*   **Body:**
    ```json
    {
      "title": "The Matrix",
      "director": "Wachowskis",
      "year": 1999
    }
    ```

### Get all movies
*   **GET** `/api/movies`

### Get a single movie by ID
*   **GET** `/api/movies/:id`

### Update a movie
*   **PUT** `/api/movies/:id`
*   **Body:**
    ```json
    {
      "watched": true
    }
    ```

### Delete a movie
*   **DELETE** `/api/movies/:id`