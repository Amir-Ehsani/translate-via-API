"use strict";

const sourceSelect = document.querySelector(".source-select");
const destSelect = document.querySelector(".dest-select");
const sourceArea = document.querySelector(".source-area");
const destArea = document.querySelector(".dest-area");
const btn = document.querySelector(".btn");

// const selectFetch = async () => {
//     const res = await fetch(
//         "https://text-translator2.p.rapidapi.com/getLanguages",
//         {
//             method: "GET",
//             headers: {
//                 "x-rapidapi-key":
//                     "56a163bcbamsh91c0089bc2aec99p1249a1jsnf54f34505c05",
//                 "x-rapidapi-host": "text-translator2.p.rapidapi.com",
//             },
//         }
//     );
//     const data = await res.json();
//     // console.log(data);
//     data.data.languages.map((e) => {
//         sourceSelect.innerHTML += `<option value="${e.code}">${e.name}</option>`;
//         destSelect.innerHTML += `<option value="${e.code}">${e.name}</option>`;
//     });
// };

// selectFetch();

// btn.addEventListener('click',async()=>{
//     const res = await fetch('https://google-api31.p.rapidapi.com/translate',{
//         method:'POST',
//         headers:{
// 		'x-rapidapi-key': '56a163bcbamsh91c0089bc2aec99p1249a1jsnf54f34505c05',
// 		'x-rapidapi-host': 'google-api31.p.rapidapi.com',
// 		'Content-Type': 'application/json'
//         },
//         body:{
//             text: 'hello',
//             from_lang: 'en',
//             to: 'fa'
//         }
//     })
//     const data = await res.text()
//     console.log(data);
// })
btn.addEventListener("click", async () => {
    const url = "https://deep-translate1.p.rapidapi.com/language/translate/v2";
    const options = {
        method: "POST",
        headers: {
            "x-rapidapi-key":
                "56a163bcbamsh91c0089bc2aec99p1249a1jsnf54f34505c05",
            "x-rapidapi-host": "deep-translate1.p.rapidapi.com",
            "Content-Type": "application/json",
        },
        body: {
            q: "Hello World!",
            source: "en",
            target: "es",
        },
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
});
