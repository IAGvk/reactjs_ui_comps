# Project Title
ui-component-compilation

## Table of Contents

## Technologies

- **Frontend**: React
  - Node.js version: <= 20.18

  ## Installation
  
### Frontend Setup

    Clone the repository:
    npm install
    npm run dev

## Docker Setup

### Build and Run with Docker Compose

To build and run both the frontend and backend services using Docker Compose, follow these steps:

1. **Ensure Docker and Docker Compose are installed** on your machine.

2. **From the project root directory**, run the following command to build the images and start the containers:

      ```bash
      docker build -t frontend:latest .
      docker run -idt -p 3000:3000 frontend:latest


### Folder structure
/project-root
    |   |-- node_modules/
    |   |-- src/
    |   |-- public/
    |   |-- package.json


