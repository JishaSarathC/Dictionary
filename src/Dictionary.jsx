import React, { useState } from "react";
export default function Dictionary(){
    const [searchItem,setSearchItem]=useState("");
    const [definition,setDefinition]=useState("");

const DictionaryData =    
[

    { word: "React", meaning: "A JavaScript library for building user interfaces." },

    { word: "Component", meaning: "A reusable building block in React." },

    { word: "State", meaning: "An object that stores data for a component." }

]
const handleSearch=()=>{
    const checkWord=DictionaryData.find(value=>value.word===searchItem);

    if(checkWord){
        setDefinition(checkWord.meaning);
    }else{
        setDefinition("Word not found in the dictionary");
    }
}

    return(
        <div>
        <h1>Dictionary App</h1>
        <input
        type="text"
        placeholder="Search for a word.." 
        value={searchItem}
        onChange={(event)=>setSearchItem(event.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <h3>Definition:</h3> <p>{definition}</p>
        </div>
    );
}