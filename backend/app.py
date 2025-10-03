from flask import Flask,request,jsonify
from xgboost import XGBRegressor
from flask_cors import CORS
import numpy as np
import pandas as pd
import yfinance as yf
import matplotlib.pyplot as plt
import base64
import io
import matplotlib
matplotlib.use('Agg')


app = Flask(__name__)
CORS(app, supports_credentials=True, resources={r"/*": {"origins": ["http://localhost:5173","http://127.0.0.1:5173"]}})

def fetch_data(ticker,date_or_per,st_date = 0,end_date = 0,period = 0,interval = 0):
    data = {}
    try:
        if period and date_or_per == "period":
            data = yf.download(ticker,period=period,interval=interval)
        elif st_date and end_date and date_or_per == "date":
            data = yf.download(ticker,start = st_date,end = end_date,interval = interval)
        else:
            raise ValueError("Either date or period not provided")
        return data
    except Exception as e:
        print(f"Error in fetching the data {e}")
        return None

def fetch_img(stock_data):
    df = pd.DataFrame(stock_data)
    df["Date"] = pd.to_datetime(df["Date"])

    # Plot Closing Price
    plt.figure(figsize=(10, 5))
    plt.plot(df["Date"], df["Close"], label="Close Price", color="blue")
    plt.title("Stock Closing Price Trend")
    plt.xlabel("Date")
    plt.ylabel("Price (USD)")
    plt.legend()
    plt.grid(True)

    # Save plot to base64 string (so you can send via JSON)
    buf = io.BytesIO()
    plt.savefig(buf, format="png")
    buf.seek(0)
    img_base64 = base64.b64encode(buf.read()).decode("utf-8")
    plt.close()

    return img_base64

def plot_prediction_base64(df, prediction):
    """
    Creates a stock prediction plot and returns it as base64 string
    """
    plt.figure(figsize=(10,5))

    # Historical data
    plt.plot(df.index, df['Close'], label="Historical Close", color="blue")

    # Predicted values
    if isinstance(prediction, (list, tuple)):
        future_index = range(len(df), len(df)+len(prediction))
        plt.plot(future_index, prediction, label="Predicted Close", color="red", marker="o")
    else:
        plt.plot(len(df), prediction, label="Predicted Close", color="red", marker="o")

    plt.title("Stock Price Prediction")
    plt.xlabel("Time (Index)")
    plt.ylabel("Price")
    plt.legend()
    plt.grid(True)

    # Save plot to buffer
    buf = io.BytesIO()
    plt.savefig(buf, format="png")
    plt.close()  # Close the figure to free memory
    buf.seek(0)

    # Convert to base64
    img_base64 = base64.b64encode(buf.read()).decode("utf-8")
    buf.close()

    return img_base64

def prediction(stock_data):
    df = pd.DataFrame(stock_data)
    features = ["Open","Close","High","Low","Volume"]
    df["N_C"] = df["Close"].shift(-1)
    print(df)
    
    
  
    predict_values = df[features].iloc[[-1]].copy()
    
    df = df.dropna()
    X = df[features]
    y = df["N_C"]
    print(X)

    model = XGBRegressor(n_estimator = 100,learning_rate = 0.15,max_depth = 7)
    model.fit(X,y)

    prediction = model.predict(predict_values)
    img = plot_prediction_base64(df,prediction)
    return float(prediction[0]),img


@app.route("/fetch_data_date",methods = ["GET","POST"])
def fetch_data_date():
    data = request.get_json()
    ticker = data.get("ticker")
    st_date = data.get("st_date")
    end_date = data.get("end_date")
    interval = data.get("Interval")
    period = data.get("period")
    date_or_per= data.get("date_or_per")
    stock_data = fetch_data(ticker,date_or_per,st_date,end_date,period,interval,)
    if stock_data is None or stock_data.empty:
        return jsonify({"success": False, "error": "No data found"})
    
    stock_data.reset_index(inplace=True)
    stock_data["Date"] = stock_data["Date"].astype(str)
    stock_data.columns = [
        col[0] if isinstance(col, tuple) else col for col in stock_data.columns
    ]
    stock_data = stock_data.to_dict(orient="records")
    img = fetch_img(stock_data)
    print(stock_data)
    predict,prediction_img = prediction(stock_data)
    if stock_data:
        return jsonify({"success" : True,"data" : stock_data,"img" : img,"prediction" : predict,"prediction_img" : prediction_img})
    else:
        return jsonify({"success":False})


@app.route("/")
def test():
    return "hello"

if __name__ == "__main__":
    app.run(debug=True)