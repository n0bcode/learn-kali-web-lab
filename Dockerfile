# Stage 1: Build the React frontend
FROM node:20-slim as frontend
WORKDIR /app

# Copy package configuration files
COPY package.json package-lock.json ./
COPY tsconfig.json .

# Install dependencies
RUN npm install

# Copy the rest of the frontend source code
COPY . .

# Build the frontend
RUN npm run build

# Stage 2: Create the Python backend runtime
FROM python:3.11-slim
WORKDIR /app

# Copy the built frontend from the 'frontend' stage
COPY --from=frontend /app/dist /app/static

# Copy the backend application code
COPY backend/ /app/

# Install Python dependencies
# --no-cache-dir reduces image size
RUN pip install --no-cache-dir -r /app/requirements.txt

# Expose the port the app runs on
EXPOSE 8000

# Command to run the application
# Use --host 0.0.0.0 to make it accessible from outside the container
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
