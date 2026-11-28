
# Bike Rental Demand Prediction

A Machine Learning project that predicts the expected number of bike rentals based on weather conditions, temperature, humidity, and time-related features.

## Project Overview

Bike rental demand changes depending on factors such as weather, temperature, season, and time of day.

The goal of this project is to build a machine learning model that estimates bike rental demand using these conditions.

The project includes data preprocessing, exploratory data analysis, model training, evaluation, and a web-based prediction interface.

## Technologies Used

- Python
- Pandas and NumPy
- Matplotlib and Seaborn
- Scikit-learn
- Joblib
- FastAPI
- React.js
- Vite
- HTML and CSS

## Dataset

The project uses the Bike Sharing Dataset from the UCI Machine Learning Repository.

Dataset: https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset

The hourly dataset contains 17,379 records.

The target variable is `cnt`, representing the total number of bike rentals.

## Data Preprocessing

The following preprocessing steps were performed:

- Checked for missing values and duplicate records.
- Converted date information into a datetime format.
- Extracted the day of the month.
- Removed unnecessary columns and potential target leakage features.
- Applied one-hot encoding to categorical variables.
- Prepared the features and target variable for model training.

The final encoded dataset contained 54 input features and one target variable.

## Exploratory Data Analysis

Exploratory Data Analysis was performed to understand patterns in bike rental demand.

Key observations:

- Bike rental demand generally increases during warmer conditions.
- Clear weather tends to have higher rental demand than rainy or snowy conditions.
- Rental demand varies throughout the day.
- The demand distribution is right-skewed.

## Machine Learning Model

**Algorithm:** Linear Regression

The dataset was divided into:

- 80% training data
- 20% testing data

The model was trained using Scikit-learn.

## Model Evaluation

The model was evaluated using four regression metrics.

| Metric | Result |
|---|---:|
| MAE | 74.0926 |
| MSE | 10086.6208 |
| RMSE | 100.4322 |
| R² Score | 0.6815 |

## Web Application

The project includes a React-based interface where users can enter:

- Season, year and month
- Day and hour
- Weekday and holiday information
- Weather conditions
- Temperature and feels-like temperature
- Humidity and windspeed

The React frontend sends these inputs to a FastAPI backend. The backend prepares the input features and uses the trained Scikit-learn model to generate a prediction.

The predicted number of bike rentals is then displayed on the website.

## Project Structure

```text
Bike-Rental-Demand-Prediction/
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── main.py
│   └── bike_rental_model.pkl
│
├── requirements.txt
├── .gitignore
├── README.md
└── Bike-Rental-Demand-Prediction.ipynb
```

## Running the Project Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Bike-Rental-Demand-Prediction
```

### 2. Set up the Python environment

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

### 3. Install backend dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Start the FastAPI backend

```bash
python -m uvicorn backend.main:app --reload
```

Backend address: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 5. Start the React frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend address displayed in your terminal, usually:

http://localhost:5173

## Future Improvements

- Experiment with additional regression algorithms.
- Improve model accuracy through hyperparameter tuning.
- Add more interactive data visualizations.
- Improve prediction performance with additional feature engineering.

## Project Status

Model training, evaluation, and local web application integration completed.

Deployment and project publication are the next steps.

## Acknowledgements

Dataset provided by the UCI Machine Learning Repository.
