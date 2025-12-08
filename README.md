# Real Estate Price Predictor

## Overview

Real Estate Price Predictor is a full-stack web application that predicts real estate prices using machine learning regression models. The project features a Python Flask backend for model training and prediction, and a React-based frontend for user interaction and visualization.

## Features

- **Interactive Web App:** Built with React, providing a user-friendly interface for entering property details and viewing predictions.
- **RESTful API Backend:** Flask API serves predictions and handles requests from the frontend.
- **Machine Learning Model:** Trained using scikit-learn, with feature scaling and model evaluation (R² score, MAE).
- **Form Validation & Async API Calls:** Ensures robust user input and real-time prediction updates.
- **Performance Optimization:** Implements caching and feature scaling to improve model accuracy and API response time.
- **Data Handling:** Utilizes Pandas and NumPy for data processing and manipulation.

## Technologies Used

- React (frontend)
- Flask (backend)
- Pandas, NumPy, scikit-learn (machine learning)
- HTML, CSS, JavaScript (ES6+)
- JSON APIs

## Folder Structure

```
real-estate-price-predictor/
  backend/
    app.py
    model.joblib
    requirements.txt
    train_model.py
    data/
  frontend/
    package.json
    public/
      index.html
    src/
      index.js
      PricePredictor.jsx
```

## Getting Started

### Backend

1. Navigate to the backend folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
3. Train the model (optional):
   ```sh
   python train_model.py
   ```
4. Run the Flask API:
   ```sh
   python app.py
   ```

### Frontend

1. Navigate to the frontend folder:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the React app:
   ```sh
   npm start
   ```

## License

This project is licensed under the MIT License.
