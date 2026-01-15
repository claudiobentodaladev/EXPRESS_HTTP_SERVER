# Express HTTP Server

A simple Node.js HTTP server built with Express.js that serves static files from the `public` directory. The server automatically detects the network IP address and opens the application in the default web browser.

## Features

- Serves static HTML, CSS, and JavaScript files from the `public` folder.
- Automatically retrieves the local IP address and opens the server URL in the browser.
- Checks for network connectivity to display network-accessible URLs.
- Supports both local development and network access.

## Installation

1. Clone the repository or download the project files.
2. Navigate to the project directory.
3. Install dependencies:

   ```bash
   npm install
   ```

## Usage

To start the server:

```bash
npm run server
```

For development with automatic restarts (requires nodemon):

```bash
npm run dev
```

The server will start on port 3000. It will log the local URL (`http://localhost:3000`) and, if connected to a network, the network URL (e.g., `http://192.168.1.100:3000`). The browser will automatically open to the network URL if available.

## Project Structure

- `src/index.mjs`: Main server file.
- `src/utils/checkNetwork.mjs`: Utility to check network connectivity.
- `public/index.html`: Sample HTML page served by the server.
- `package.json`: Project configuration and dependencies.

## Dependencies

- [Express.js](https://expressjs.com/): Web framework for Node.js.

## Author

Claudio Bento Dala

## License

ISC
