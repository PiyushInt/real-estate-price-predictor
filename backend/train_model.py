import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_absolute_error
import joblib

# -------------------------------
# 1. Load UCI Real Estate Dataset
# -------------------------------

DATA_DIR = "data"
FILE_NAME = "Real estate valuation data set.xlsx"
data_path = os.path.join(DATA_DIR, FILE_NAME)

# Read Excel file
df = pd.read_excel(data_path, engine="openpyxl")

# Columns in this dataset typically are:
# 'No',
# 'X1 transaction date',
# 'X2 house age',
# 'X3 distance to the nearest MRT station',
# 'X4 number of convenience stores',
# 'X5 latitude',
# 'X6 longitude',
# 'Y house price of unit area'

feature_cols = [
    "X1 transaction date",
    "X2 house age",
    "X3 distance to the nearest MRT station",
    "X4 number of convenience stores",
    "X5 latitude",
    "X6 longitude",
]
target_col = "Y house price of unit area"

X = df[feature_cols]
y = df[target_col]

# -------------------------------
# 2. Build Pipeline (Scaling + Regression)
# -------------------------------

model = Pipeline(
    steps=[
        ("scaler", StandardScaler()),
        ("regressor", LinearRegression()),
    ]
)

# -------------------------------
# 3. Train/Test Split
# -------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=42
)

model.fit(X_train, y_train)

# -------------------------------
# 4. Evaluate (R², MAE)
# -------------------------------

y_pred = model.predict(X_test)

r2 = r2_score(y_test, y_pred)
mae = mean_absolute_error(y_test, y_pred)

print(f"R² score: {r2:.4f}")
print(f"MAE: {mae:.4f}")

# -------------------------------
# 5. Save Model + Metrics
# -------------------------------

joblib.dump(
    {
        "model": model,
        "r2": r2,
        "mae": mae,
        "feature_cols": feature_cols,
    },
    "model.joblib",
)

print("Model and metrics saved to model.joblib")
