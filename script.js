let  quoteText = document.querySelector('#quoteText');
let authorText = document.querySelector('#quoteAuthor');
let quoteBtn = document.querySelector('.new-quote');


const quotes = async () => {
    const apiUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent('https://zenquotes.io/api/random');

   
    try{
        const response = await fetch(apiUrl);
        console.log(response);
        const data = await response.json();
    
        const quotesData = JSON.parse(data.contents)[0]
        quoteText.textContent = quotesData.q;
        authorText.textContent = quotesData.a ? quotesData.a : 'Unknown';

    }
    catch(error) {
        console.error('Error fetching quotes:', error);
        quoteText.textContent = 'Failed to fetch a new quote. Please try again later.';
        authorText.textContent = '';
    }
}

quoteBtn.addEventListener('click', quotes);
// Initial quote fetch