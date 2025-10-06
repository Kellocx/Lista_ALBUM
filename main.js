const endpoint = 'https://jsonplaceholder.typicode.com/albums/';

const albumList = document.getElementById('album-list');

//funzione di recupero oggetto API con il method FETCH di JS

function fetchDati(){
    fetch(endpoint)

        .then(response => {


            if(!response.ok){
                throw new Error(`Errore http : ${response.status}`);
            }

            return response.json();

        })

        .then(data => {
            //funzione da cambiare volendo per tipi di dati interessati
            renderAlbums(data);
        })

        //non indispensabile

        .then(data => console.log(data));
}

//render - visualizzazione 
function renderAlbums(data){

    //per ogni utente ricevuto dal API
    data.forEach(album => {

        //per ogni utente dovremmo creare un elemento nell html
        const li = document.createElement('li');

        //impostare il contenuto del <li> con nome ed email
        li.textContent = `${album.title}`;

        //appendere il <li> alla lista html (<ul> con id user-list)
        albumList.appendChild(li);

    })


}


fetchDati();