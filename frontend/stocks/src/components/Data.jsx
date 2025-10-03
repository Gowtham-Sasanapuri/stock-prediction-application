import React from "react";
import styles from "./css/data.module.css"

export default function Data({stock_data,img}){
    return (
        <>
        <div id={styles.container}>
            <div className={styles.data_table}>
                <div className={styles.inner_div}>
                    <table className={styles.table}>
                                        <thead>
                                            <tr>
                                                <th className={styles.date}>Date</th>
                                                <th>Open</th>
                                                <th>High</th>
                                                <th>Low</th>
                                                <th>Close</th>
                                                <th className={styles.volume}>Volume</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {stock_data.map((ele,ind) => (
                                                <tr key={ind}>
                                                    <td>{ele.Date}</td>
                                                    <td>{ele.Open.toFixed(3)}</td>
                                                    <td>{ele.High.toFixed(3)}</td>
                                                    <td>{ele.Low.toFixed(3)}</td>
                                                    <td>{ele.Close.toFixed(3)}</td>
                                                    <td>{ele.Volume.toFixed(3)}</td>
                                                </tr>
                                            )
                                            
                                        )}
                                        </tbody>
                    </table>
                </div>
                <div className={styles.img_div}>
                    <img src={`data:image/png;base64,${img}`} alt="" />
                </div>
            </div>
        </div>
        </>
    )
}