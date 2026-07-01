import React, { useState } from "react";
import{useImmer} from "use-immer";

export default function Form() {
 const [person, setPerson] = useImmer({
    name: "Christopher Nolan",
    artwork: {
      title: "Interstellar",
      city: "Canada",
      image:
        "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg"
    },
  });
  const handleNameChange=(e)=>{
    setPerson({
        ...person,
        name:e.target.value
    })
  }
  const handleTitleChange=(e)=>{
    setPerson({
        ...person,
        artwork:{
            ...person.artwork,
            title:e.target.value
            
        }
    })
  }
   const handleCityChange=(e)=>{
    setPerson({
        ...person,
        artwork:{
            ...person.artwork,
            city:e.target.value
            
        }
    })
  }
   const handleImageChange=(e)=>{
    setPerson({
        ...person,
        artwork:{
            ...person.artwork,
            image:e.target.value
            
        }
    })
  }





  return <div>
      <h1>Movie Form</h1>
      <label>
        Name : <input value={person.name} onChange={handleNameChange} />
      </label>
      <br />
      <label>
        Title : <input value={person.artwork.title} onChange={handleTitleChange} />
      </label>
      <br />
      <label>
        City : <input value={person.artwork.city} onChange={handleCityChange}/>
      </label>
      <br />
      <label>
        Image : <input value={person.artwork.image} onChange={handleImageChange} />
      </label>
      <br />

      <p>
        <i>{person.artwork.title}</i>
        {" by "}
        {person.name}
        <br/>
        located in {person.artwork.city}
      </p>

      <img
      src={person.artwork.image}
      alt={person.artwork.title}
      style={{
        width:"300px"
      }}
      
      />
    </div>;
}
