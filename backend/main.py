
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib
from pathlib import Path

app = FastAPI(title="Bike Rental Demand Prediction API")

# Allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
   allow_origins=[
    "http://localhost:5173",
    "https://bike-rental-frontend-kohl.vercel.app",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model and its feature columns
model_path = Path(__file__).parent / "bike_rental_model.pkl"
model_data = joblib.load(model_path)

model = model_data["model"]
feature_columns = model_data["feature_columns"]


# Define the input data
class PredictionInput(BaseModel):
    season: int
    yr: int
    mnth: int
    day: int
    hr: int
    weekday: int
    holiday: int
    workingday: int
    weathersit: int
    temp: float
    atemp: float
    hum: float
    windspeed: float


@app.get("/")
def home():
    return {"message": "Bike Rental Demand Prediction API is running!"}


@app.post("/predict")
def predict(data: PredictionInput):

    # Start with all 54 features set to zero
    input_data = pd.DataFrame(
        0, index=[0], columns=feature_columns
    )

    # Fill numerical features
    input_data["yr"] = data.yr
    input_data["day"] = data.day
    input_data["holiday"] = data.holiday
    input_data["workingday"] = data.workingday
    input_data["temp"] = data.temp
    input_data["atemp"] = data.atemp
    input_data["hum"] = data.hum
    input_data["windspeed"] = data.windspeed

    # Fill one-hot encoded categorical features
    categories = {
        "season": data.season,
        "mnth": data.mnth,
        "hr": data.hr,
        "weekday": data.weekday,
        "weathersit": data.weathersit,
    }

    for column, value in categories.items():
        feature_name = f"{column}_{value}"

        if feature_name in input_data.columns:
            input_data[feature_name] = 1

    # Generate prediction
    prediction = model.predict(input_data)[0]

    return {
        "predicted_rentals": max(0, round(float(prediction)))
    }
