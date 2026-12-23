
import React, { useState } from "react";
import axios from "axios";

function Display_Inventory() {
    const [res, setres] = useState([]);

    const resp = async () => {
        const response = await axios.get("http://localhost:8000");
        setres(response.data);
    };

    resp();

    return (
        <div>
            <h1>Inventory Management</h1>
            <table border="1">
                <tr>
                    <th>ID</th>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Price</th>
                </tr>
                {res.map((inventory) => (
                    <tr key={inventory.id}>
                        <td>{inventory.id}</td>
                        <td>{inventory.prodname}</td>
                        <td>{inventory.qty}</td>
                        <td>{inventory.price}</td>
                    </tr>
                ))}
            </table>
        </div>
    );
}

function AddInventory() {
    const [id, setId] = useState(0);
    const [name, setName] = useState("");
    const [qty, setQty] = useState(0);
    const [price, setPrice] = useState(0);

    const SubmitEvent = async () => {
        const fo = {
            id: id,
            prodname: name,
            qty: qty,
            price: price
        };

        await axios.post("http://localhost:8000/add", fo);
        alert("Product Added");
        window.location.reload();
    };

    return (
        <div>
            <h1>Inventory Management</h1>

            <table>
                <tr>
                    <td>ID</td>
                    <td><input type="number" value={id} onChange={(e) => setId(e.target.value)} /></td>
                </tr>
                <tr>
                    <td>Product Name</td>
                    <td><input type="text" value={name} onChange={(e) => setName(e.target.value)} /></td>
                </tr>
                <tr>
                    <td>Quantity</td>
                    <td><input type="number" value={qty} onChange={(e) => setQty(e.target.value)} /></td>
                </tr>
                <tr>
                    <td>Price</td>
                    <td><input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></td>
                </tr>
                <tr>
                    <td><button onClick={SubmitEvent}>Submit</button></td>
                </tr>
            </table>
        </div>
    );
}

export { Display_Inventory, AddInventory };
//----------------------------------------------------
//npx create-react-app program6
//cd program6
//npm install express cors axios
//terminal 01:$npm start
//terminal 02:$node myinventory.js (run on project home not in src)
