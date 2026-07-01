import React from 'react'

export default function Vendor({ car, deleteCar }) {
  return (
    <li className="car-item">
      <img src={car.imgUrl} alt={car.model} className="car-img" />

      <div className="car-info">
        <h3>{car.model}</h3>
        <p>Vendor: {car.vendor}</p>
        <p className="price">Price: {car.price} AZN</p>
      </div>

      <button 
        onClick={(e) => { 
          e.stopPropagation(); 
          deleteCar(car.id); 
        }}
        className="remove-btn"
      >
        Remove
      </button>
    </li>
  )
}