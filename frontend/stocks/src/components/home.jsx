import React from "react";
import styles from "./css/home.module.css"
import stk_img from "./css/med_20231101095459_lean-on-these-stocks-during-gdp-expansion.jpg"
import { useNavigate } from "react-router-dom";

export default function Home(){
    let nav = useNavigate()
    let main_page = () =>{
        nav("/MainPage");
    }

    return(
        <>
        <div id={styles.container}>
            <div id={styles.header}><h1>
                Stock Prediction</h1>
            </div>
            <div id={styles.contents}>
                <div id={styles.left}>
                    <h1>About us</h1>
                    <p>Welcome to Stock Predictor
Step into the future of investing with Stock Predictor! 
Simply enter a company ticker (like AAPL) to get the next 
day's stock price forecast. Our intuitive React interface 
delivers instant results, powered by a Flask backend that uses yfinance 
to fetch data and XGBoost for accurate, on-demand predictions. Start exploring now!</p>
                </div>
                <div id={styles.right}>
                    <img src={stk_img} alt="stock Image" className={styles.stock_img}/>
                </div>
            </div>
            <div className={styles.btn}>
                 <button className={styles.btn} onClick={main_page}>Go to Main Page</button>
            </div>
        </div>
        </>
    )
}