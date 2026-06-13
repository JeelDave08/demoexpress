import axios from "axios";
import React from "react";
function Add() {
    const [txt1, setTxt1] = React.useState("");
    const [txt2, setTxt2] = React.useState("");
    const [txt3, setTxt3] = React.useState(""); 
    const saveData = () => {
        var myobj = {
            name: txt1,
            price:txt2,
            description:txt3
        }   
        axios.post("http://127.0.0.1:3000/addData", myobj).then((res) => {
            console.log(res.data)
            alert("Data Added")
        })
    }
    return (<>
        <h1>addcomponent</h1>
        <input type="text" placeholder="Enter Product Name" onChange={(e) => setTxt1(e.target.value)} />
        <input type="text" placeholder="Enter Product Price" onChange={(e) => setTxt2(e.target.value)} />
        <input type="text" placeholder="Enter Product Details" onChange={(e) => setTxt3(e.target.value)} />
        <button onClick={saveData}>Save</button>
    </>
    )
}
export default Add;