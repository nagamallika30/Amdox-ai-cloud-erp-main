from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Dict, List, Optional
import datetime
import pandas as pd

try:
    from prophet import Prophet
except Exception:  # Prophet has native dependencies; keep a deterministic fallback available.
    Prophet = None

app = FastAPI(title="Amdox AI Forecasting Service", version="1.0.0")
trained_series: Dict[str, List["StockMovement"]] = {}

class StockMovement(BaseModel):
    date: str
    quantity: float

class ForecastRequest(BaseModel):
    tenantId: str
    itemId: str
    history: List[StockMovement]
    daysToPredict: int = 30

class ForecastResult(BaseModel):
    date: str
    predictedDemand: float
    confidenceLow: float
    confidenceHigh: float
    method: str


def _series_key(tenant_id: str, item_id: str) -> str:
    return f"{tenant_id}:{item_id}"


def _parse_history(history: List[StockMovement]) -> pd.DataFrame:
    df = pd.DataFrame([{"ds": h.date, "y": h.quantity} for h in history])
    df["ds"] = pd.to_datetime(df["ds"], errors="coerce")
    df = df.dropna().sort_values("ds")
    if len(df) < 3:
        raise HTTPException(status_code=400, detail="At least 3 valid dated observations are required.")
    return df


def _linear_forecast(history: List[StockMovement], days: int) -> List[ForecastResult]:
    df = _parse_history(history)
    df["x"] = (df["ds"] - df["ds"].min()).dt.days

    x_mean = df["x"].mean()
    y_mean = df["y"].mean()
    denominator = ((df["x"] - x_mean) ** 2).sum()
    slope = 0 if denominator == 0 else (((df["x"] - x_mean) * (df["y"] - y_mean)).sum() / denominator)
    intercept = y_mean - slope * x_mean

    residuals = df["y"] - (intercept + slope * df["x"])
    error_band = max(float(residuals.std(ddof=0) if len(residuals) > 1 else 0), y_mean * 0.08, 1.0)
    last_date = df["ds"].max().date()
    last_x = int(df["x"].max())

    predictions = []
    for offset in range(1, days + 1):
        demand = max(0, float(intercept + slope * (last_x + offset)))
        target_date = last_date + datetime.timedelta(days=offset)
        predictions.append(ForecastResult(
            date=target_date.strftime("%Y-%m-%d"),
            predictedDemand=round(demand, 2),
            confidenceLow=round(max(0, demand - (1.96 * error_band)), 2),
            confidenceHigh=round(demand + (1.96 * error_band), 2),
            method="linear-regression"
        ))

    return predictions


def _prophet_forecast(history: List[StockMovement], days: int) -> Optional[List[ForecastResult]]:
    if Prophet is None or len(history) < 10:
        return None

    df = _parse_history(history)
    model = Prophet(daily_seasonality=False, weekly_seasonality=True, yearly_seasonality=False)
    model.fit(df)
    future = model.make_future_dataframe(periods=days)
    forecast = model.predict(future).tail(days)

    return [
        ForecastResult(
            date=row.ds.strftime("%Y-%m-%d"),
            predictedDemand=round(max(0, float(row.yhat)), 2),
            confidenceLow=round(max(0, float(row.yhat_lower)), 2),
            confidenceHigh=round(max(0, float(row.yhat_upper)), 2),
            method="prophet"
        )
        for row in forecast.itertuples()
    ]

@app.post("/train/{tenantId}/{itemId}")
async def train_model(tenantId: str, itemId: str, request: ForecastRequest):
    _parse_history(request.history)
    trained_series[_series_key(tenantId, itemId)] = request.history

    method = "prophet" if Prophet is not None and len(request.history) >= 10 else "linear-regression"
    return {
        "status": "success",
        "method": method,
        "observations": len(request.history),
        "message": f"Forecast baseline stored for item {itemId} in tenant {tenantId}"
    }


@app.post("/forecast", response_model=List[ForecastResult])
async def forecast_from_history(request: ForecastRequest):
    forecast = _prophet_forecast(request.history, request.daysToPredict)
    return forecast or _linear_forecast(request.history, request.daysToPredict)

@app.get("/predict/{tenantId}/{itemId}", response_model=List[ForecastResult])
async def predict_demand(tenantId: str, itemId: str, days: int = 30):
    history = trained_series.get(_series_key(tenantId, itemId))
    if not history:
        raise HTTPException(
            status_code=404,
            detail="No trained baseline found for this tenant/item. Call POST /train/{tenantId}/{itemId} first."
        )

    forecast = _prophet_forecast(history, days)
    return forecast or _linear_forecast(history, days)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
