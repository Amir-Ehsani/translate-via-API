"use strict";

const sourceSelect = document.querySelector(".source-select");
const destSelect = document.querySelector(".dest-select");
const sourceArea = document.querySelector(".source-area");
const destArea = document.querySelector(".dest-area");
const btn = document.querySelector(".btn");

const selectFetch = async () => {
    const res = await fetch(
        "https://deep-translate1.p.rapidapi.com/language/translate/v2/languages",
        {
            method: "GET",
            headers: {
                'x-rapidapi-key': '0fac21af67msh0aec49b3b1204efp1f2666jsn1deb45c62355',
                'x-rapidapi-host': 'deep-translate1.p.rapidapi.com'
            },
        }
    );
    const data = await res.json();
    // console.log(data);
    data.languages.map((e) => {
        sourceSelect.innerHTML += `<option value="${e.language}">${e.name}</option>`;
        destSelect.innerHTML += `<option value="${e.language}">${e.name}</option>`;
    });
};

selectFetch();

btn.addEventListener('click',()=>{
    try{
    fetch('https://deep-translate1.p.rapidapi.com/language/translate/v2',{
        method:'POST',
        headers:{
            'x-rapidapi-key': '0fac21af67msh0aec49b3b1204efp1f2666jsn1deb45c62355',
            'x-rapidapi-host': 'deep-translate1.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        body:{
            q: 'hello',
            source: 'en',
            target: 'fa'
        }
    })
        .then(res=> res.json())
        .then(data=>console.log(data))
        .catch(err=>console.log(err))
    }catch(err){
        alert('unfortunately something went wrong')
    }
})
