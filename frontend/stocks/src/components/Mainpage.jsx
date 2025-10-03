import React, { useEffect, useState } from "react";
import styles from "./css/mainPage.module.css"
import Data from "./Data"
import Loader from "./loader";

export default function Main(){

    let [ticker,setTicker] = useState("")
    let [per_or_date,set_per_or_date] = useState(false)
    let [period,set_period] = useState("3mo")
    let [st_date,set_st_date] = useState("")
    let [end_date,set_end_date] = useState("")
    let [Interval,set_Interval] = useState("1d")
    let [stock_data,set_data] = useState([])
    let [date_or_period,set_date_or_per] = useState("period")
    let [prediction_value,set_prediction_value] = useState("")
    let [prediction_img,set_prediction_image] = useState("")
    let [img,set_img] = useState("")
    let [load,set_load] = useState(false)

    let predict = () => {

        if (ticker == ticker.toLowerCase()){
            alert("Ticker must be Capital")
        }
        
        else if (((end_date && st_date) || (period)) && ticker) {
            set_load(true)
            fetch("http://localhost:5000/fetch_data_date",{
                method : "POST",
                body : JSON.stringify({"ticker" : ticker,"st_date" : st_date,"end_date" : end_date,"Interval" : Interval,"period" : period,"date_or_per" : date_or_period}),
                headers : {
                    "Content-Type" : "application/json"
                }
            }).then(response => response.json())
            .then(data => {
                // console.log(data)
                if(data.success){
                    let fake_data = data.data.map((ele) => ({...ele}))
                    set_data(fake_data)
                    set_img(data.img)
                    set_prediction_value(data.prediction)
                    set_prediction_image(data.prediction_img)
                    console.log(data.img) 
                } 
            }
            ).catch(err => 
                console.error(err) 
            ).finally( () => set_load(false))
        }else{
            alert("Fill all the Requirements")
        }
    }

    useEffect(() => {
        console.log(stock_data)
    },[stock_data])

    return (
        <>
        <div id={styles.container}>
            <div id={styles.header}>
                <h1>Stocks Predictor</h1>
            </div>
            <div id={styles.input_boxes}>
                <div id={styles.stock_info_header}>
                    <h1>Fill in Stock Information</h1>
                </div>
                <div id={styles.stocks_info_entry}>
                        <div>
                        <label>Enter Ticker : </label>
                        <input type="text" name="" id={styles.ticker} onChange={(e) => setTicker(e.target.value)} value={ticker}/>
                    </div>

                    <div id={styles.selection}>
                        <div>
                            <input type="radio" name="per_or_Date" id="Period" onChange={() => {set_per_or_date(false)
                                set_date_or_per("period")
                            }} defaultChecked/>
                            <label htmlFor="Period">Period</label>
                        </div>
                        <div>
                            <input type="radio" name="per_or_Date" id="Date" onChange={() =>{set_per_or_date(true)
                                set_date_or_per("date")
                            } }/>
                            <label htmlFor="Date">Date</label>
                        </div>
                    </div>

                    {
                        per_or_date && 
                        <div>
                            <div>
                            <label>Starting Date : </label>
                            <input type="date"
                            className={styles.st_date}
                            max={new Date().toISOString().split("T")[0]}
                            onChange={(e) => set_st_date(e.target.value)}
                            />
                    </div>
                    <div>
                            <label htmlFor="">Ending date : </label>
                            <input type="date"
                            max={new Date().toISOString().split("T")[0]} 
                            className={styles.st_date}
                            onChange={e => set_end_date(e.target.value)}/>
                    </div>
                        </div>
                    }
                    {
                        !per_or_date &&
                        <div>
                        <label htmlFor="">Time Period : </label>
                        <select name="" id="" onChange={e => set_period(e.target.value)}>
                            
                            <option value="3mo">3 months</option>
                            <option value="6mo">6 months</option>
                            <option value="1y">1 year</option>
                            <option value="2y">2 years</option>
                            <option value="5y">5 years</option>
                        </select>
                        </div>              
                        }
                        {
                            ((period == "1y") || (period == "2y") || (period == "5y")) && !per_or_date &&
                            <>
                            <div>
                                <label htmlFor=""> Interval : </label>
                                <select name="" id="" onChange={e => set_Interval(e.target.value)}>
                                    <option value="1d">Days</option>
                                    <option value="5d">5 Days</option>
                                    <option value="1wk">Weeks</option>
                                    <option value="1mo">Months</option>
                                    <option value="3mo">3 Months</option>
                                </select>
                            </div>
                            </>
                        }
                        {
                            ((period == "3mo") || (period == "6mo")) && !per_or_date &&
                            <>
                            <div>
                                <label htmlFor=""> Interval : </label>
                                <select name="" id="" onChange={e => set_Interval(e.target.value)}>
                                    <option value="1d">1 days</option>
                                    <option value="5d">5 days</option>
                                    <option value="1wk">Weeks</option>
                                </select>
                            </div>
                            </>
                        }
                        {
                            per_or_date && per_or_date &&
                            <>
                            <div>
                                <label htmlFor=""> Interval : </label>
                                <select name="" id="" onChange={e => set_Interval(e.target.value)}>
                                    <option value="1d">Days</option>
                                    <option value="5d">5 Days</option>
                                    <option value="1wk">Weeks</option>
                                    <option value="1mo">Months</option>
                                    <option value="3mo">3 Months</option>
                                </select>
                            </div>
                            </>
                        }
                </div>
                <div className={styles.search_btn}>
                    <button onClick={() => predict()}>Predict</button>
                </div>
            </div>
            {
                load ? (<Loader></Loader>) : (
                    <>
                    {
                (stock_data.length !== 0) &&
                <div id={styles.data}>
                        <div id={styles.data_header}>
                            <h1>Stocks Data</h1>
                        </div>
                        <div>
                            <Data stock_data={stock_data} img={img}/>
                        </div>
                </div>
            }

            {

                prediction_value &&
            <div className={styles.predict_div}>
                <div className={styles.prediction_headers}>
                    <h1>Predicted Value</h1>
                </div>
                <div className={styles.predicted_values_div}>
                    <div><p className={styles.prediction_value}>{prediction_value.toFixed(3)}</p></div>
                    
                    <div className={styles.prediction_img_div}><img src={`data:img/png;base64,${prediction_img}`} alt="" /></div>
                </div>
            </div>
            }
            </>
            )
}
        </div>
        </>
        
    )
}