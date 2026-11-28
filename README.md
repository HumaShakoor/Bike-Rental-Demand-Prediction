
# Bike Rental Demand Prediction

A Machine Learning project that predicts hourly bike rental demand based on weather conditions, time, and other environmental factors.

The project uses a Linear Regression model trained on the UCI Bike Sharing Dataset and provides an interactive web application built with React and FastAPI.

## Live Demo

- **Frontend:** https://bike-rental-frontend-kohl.vercel.app/
- **Backend API:** https://bike-rental-demand-prediction.vercel.app/
- **API Documentation:** https://bike-rental-demand-prediction.vercel.app/docs

## Project Overview

Bike rental demand changes depending on factors such as temperature, humidity, weather conditions, and time of day.

The goal of this project is to develop a machine learning model that estimates the number of bike rentals based on these factors.

## Dataset

- **Dataset:** UCI Bike Sharing Dataset
- **Source:** https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset
- **File Used:** hour.csv
- **Target Variable:** cnt (total bike rentals)

## Technologies Used

### Machine Learning and Backend
- Python
- Pandas
- NumPy
- Scikit-learn
- FastAPI
- Joblib

### Frontend
- React
- JavaScript
- HTML
- CSS

### Deployment and Version Control
- Vercel
- Git
- GitHub

## Data Preprocessing

The following preprocessing steps were performed:

1. Loaded and explored the dataset.
2. Checked for missing values and duplicate records.
3. Converted date information into useful features.
4. Removed unnecessary columns and potential target leakage columns.
5. Applied one-hot encoding to categorical variables.
6. Prepared the features and target variable for model training.

After preprocessing, the dataset contained 17,379 records and 54 input features.

## Exploratory Data Analysis

Exploratory Data Analysis was performed to understand the relationship between bike rental demand and different factors.

The analysis included:

- Distribution of bike rental demand.
- Temperature and rental demand relationship.
- Weather conditions and rental demand.
- Average rental demand by hour.

## Machine Learning Model

**Algorithm:** Linear Regression

The dataset was divided into training and testing sets using an 80:20 split.

The model was trained using the training data and evaluated on the testing data.

## Model Evaluation

The model achieved the following results:

| Evaluation Metric | Result |
|---|---:|
| MAE | 74.0926 |
| MSE | 10086.6208 |
| RMSE | 100.4322 |
| R² Score | 0.6815 |

## Web Application

The project includes an interactive web application where users can enter:

- Season, year, and month
- Day and hour
- Weekday and holiday information
- Working day status
- Weather conditions
- Temperature and feels-like temperature
- Humidity and windspeed

The React frontend sends the input data to the FastAPI backend, which uses the trained machine learning model to generate a bike rental demand prediction.

## Project Structure

```text
Bike-Rental-Demand-Prediction/
│
├── backend/
│   ├── main.py
│   ├── bike_rental_model.pkl
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── Bike_Rental_Phase_2.ipynb
├── README.md
├── requirements.txt
└── .gitignore
```

## Running the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/HumaShakoor/Bike-Rental-Demand-Prediction.git
cd Bike-Rental-Demand-Prediction
```

### 2. Run the Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend will run at:

http://127.0.0.1:8000

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at:

http://localhost:5173

## Future Improvements

- Experiment with additional machine learning algorithms.
- Improve prediction accuracy.
- Add more interactive data visualizations.
- Explore advanced feature engineering techniques.

## Author

Developed as part of an AI and Machine Learning internship project.
