# DevOps Stage 1 API

This is a simple Node.js/Express API deployed behind an Nginx reverse proxy.

## Live URL
http://13.57.177.14/

## How to Run Locally

1. Clone the repository: `git clone <your-repo-link>`
2. Navigate to the directory: `cd devops-stage-1`
3. Install dependencies: `npm install`
4. Start the server: `node index.js`
5. The API will be available at `http://localhost:3000`

## Endpoints

- `GET /` : Returns `{"message": "API is running"}`
- `GET /health` : Returns `{"message": "healthy"}`
- `GET /me` : Returns personal details (name, email, github)
