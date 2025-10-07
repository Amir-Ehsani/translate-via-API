'use strict'

const sourceSelect = document.querySelector('.source-select')
const destSelect = document.querySelector('.dest-select')
const sourceArea = document.querySelector('.source-area')
const destArea = document.querySelector('.dest-area')


const selectFetch = async()=>{
    const res = await fetch('https://deep-translate1.p.rapidapi.com/language/translate/v2/languages',{
        method : 'GET',
        headers : {
            'x-rapidapi-key': '56a163bcbamsh91c0089bc2aec99p1249a1jsnf54f34505c05',
		    'x-rapidapi-host': 'deep-translate1.p.rapidapi.com'
        },
    })
    const data = await res.json()
    console.log(data);
    data.languages.map(e=>{
        sourceSelect.innerHTML += `<option value="${e.language}">${e.name}</option>`
        destSelect.innerHTML += `<option value="${e.language}">${e.name}</option>`
    })
    
}

selectFetch()