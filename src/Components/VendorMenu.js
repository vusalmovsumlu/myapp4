import React, { useRef, useState } from "react";
import Car from "./Vendor";

export default function VendorMenu() {
  const [cars, setCars] = useState([
    {
      id: 1,
      model: "BMW M5",
      vendor: "4.4",
      price: "60.000",
      imgUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoNS-sCvODNwJ-FQVevhltA4oVw3yafwaczIFcky1EkQ&s=10",
    },
  ]);
  const [model, setModel] = useState("");
  const [vendor, setVendor] = useState("");
  const [price, setPrice] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const next = useRef(2);

  const addCar = () => {
    const newCar = { 
      id: next.current, 
      model: model, 
      vendor: vendor, 
      price: price, 
      imgUrl: imgUrl 
    };
    setCars([...cars, newCar]);

    setModel("");
    setVendor("");
    setPrice("");
    setImgUrl("");
    next.current += 1;
  };

  const updateCar = () => {
    if (!selectedId) return;
    const updatedCars = cars.map((c) =>
      c.id === selectedId ? { ...c, model, vendor, price, imgUrl } : c
    );
    setCars(updatedCars);

    setModel("");
    setVendor("");
    setPrice("");
    setImgUrl("");
    setSelectedId(null);
  };

  const deleteCar = (id) => {
    const filteredCars = cars.filter((c) => c.id !== id);
    setCars(filteredCars);
  };

  const sortHighToLow = () => {
    const sorted = [...cars].sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    setCars(sorted);
  };

  const sortAZ = () => {
    const sorted = [...cars].sort((a, b) => a.model.localeCompare(b.model));
    setCars(sorted);
  };

  return (
    <div style={{ display: "flex", padding: "20px" }}>
      <div style={{ width: "50%" }}>
        <button onClick={sortHighToLow}>Higher To Lower</button>
        <button onClick={sortAZ} style={{ display: "block", marginTop: "10px", marginBottom: "20px" }}>A-Z</button>
        
        <ul>
          {cars.map((c) => (
            <div key={c.id} onClick={() => {
              setSelectedId(c.id);
              setModel(c.model);
              setVendor(c.vendor);
              setPrice(c.price);
              setImgUrl(c.imgUrl);
            }}>
              <Car car={c} deleteCar={deleteCar} />
            </div>
          ))}
        </ul>
      </div>

      <div style={{ width: "50%", paddingLeft: "20px" }}>
        <div>
          <label style={{ color: "red", display: "block" }}>model</label>
          <input value={model} onChange={(e) => setModel(e.target.value)} />
        </div>
        <div>
          <label style={{ color: "red", display: "block" }}>vendor</label>
          <input value={vendor} onChange={(e) => setVendor(e.target.value)} />
        </div>
        <div>
          <label style={{ color: "red", display: "block" }}>price</label>
          <input value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div>
          <label style={{ color: "red", display: "block" }}>imageUrl</label>
          <input value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} />
        </div>

        <div style={{ marginTop: "20px" }}>
          <button onClick={addCar}>ADD</button>
          <button onClick={updateCar} style={{ marginLeft: "10px" }}>UPDATE</button>
        </div>
      </div>
    </div>
  );
}