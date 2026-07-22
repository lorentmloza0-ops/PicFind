
// ==========================
// GET ELEMENTS
// ==========================

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const gallery = document.getElementById("gallery");
const status = document.getElementById("status");
const darkButton = document.getElementById("darkMode");


// ==========================
// SEARCH BUTTON
// ==========================

if(searchBtn){

    searchBtn.addEventListener("click", searchImages);

}


if(searchInput){

    searchInput.addEventListener("keydown", function(e){

        if(e.key === "Enter"){

            searchImages();

        }

    });

}


// ==========================
// SEARCH IMAGES
// ==========================

async function searchImages(){

    let query = searchInput.value.trim();


    if(query === ""){

        status.innerHTML = "Describe something first.";

        return;

    }


    status.innerHTML = "Searching... 🔎";

    gallery.innerHTML = "";


    try{


        const response = await fetch(
            `http://127.0.0.1:5000/search?query=${encodeURIComponent(query)}`
        );


        const images = await response.json();


        status.innerHTML = "";


        if(images.length === 0){

            gallery.innerHTML =
            "<h2>No images found</h2>";

            return;

        }


        displayImages(images);



    }catch(error){

        status.innerHTML =
        "Could not connect to PicFind server ❌";

        console.log(error);

    }

}



// ==========================
// DISPLAY IMAGES
// ==========================

function displayImages(images){


    if(!gallery) return;


    gallery.innerHTML = "";


    images.forEach(photo=>{


        let card = document.createElement("div");


        card.className = "card";


        card.innerHTML = `

        <img src="${photo.image}" loading="lazy">


        <div class="card-info">

        <p>
        📷 ${photo.author}
        </p>


        <button onclick="saveFavorite('${photo.image}')">
        ❤️ Favorite
        </button>


        <button onclick="downloadImage('${photo.image}')">
        📥 Download
        </button>


        </div>

        `;


        gallery.appendChild(card);


    });


}



// ==========================
// EXPLORE PAGE
// ==========================

async function loadExploreImages(){


    if(!gallery) return;


    gallery.innerHTML =
    "Loading discoveries... 🔥";


    try{


        const response = await fetch(
            "http://127.0.0.1:5000/search?query=technology"
        );


        const images = await response.json();


        displayImages(images);



    }catch(error){


        gallery.innerHTML =
        "Could not load images ❌";


        console.log(error);

    }


}



if(gallery && !searchInput){

    loadExploreImages();

}



// ==========================
// FAVORITES
// ==========================

function saveFavorite(image){


    let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];


    favorites.push(image);


    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


    alert("Saved ❤️");


}



const favoritesGallery =
document.getElementById("favoritesGallery");



if(favoritesGallery){


    let savedImages =
    JSON.parse(localStorage.getItem("favorites")) || [];



    if(savedImages.length === 0){


        favoritesGallery.innerHTML =
        "<h2>No favorite images yet ❤️</h2>";

    }



    savedImages.forEach(image=>{


        favoritesGallery.innerHTML += `

        <div class="card">

        <img src="${image}">


        <div class="card-info">

        <button onclick="removeFavorite('${image}')">

        ❌ Remove

        </button>

        </div>


        </div>

        `;


    });


}



function removeFavorite(image){


    let savedImages =
    JSON.parse(localStorage.getItem("favorites")) || [];



    savedImages =
    savedImages.filter(item=>item !== image);



    localStorage.setItem(
        "favorites",
        JSON.stringify(savedImages)
    );


    location.reload();


}




// ==========================
// DARK MODE
// ==========================


if(darkButton){


    darkButton.addEventListener("click",()=>{


        document.body.classList.toggle("dark");


        localStorage.setItem(
            "dark",
            document.body.classList.contains("dark")
        );


    });


}



if(localStorage.getItem("dark") === "true"){


    document.body.classList.add("dark");


}



// ==========================
// DOWNLOAD
// ==========================


async function downloadImage(url){


    try{


        const response = await fetch(url);


        const blob =
        await response.blob();


        const link =
        document.createElement("a");


        link.href =
        URL.createObjectURL(blob);


        link.download =
        "PicFind-image.jpg";


        link.click();


    }catch(error){


        alert("Download failed");

        console.log(error);

    }


}



// ==========================
// IDEA BUTTONS
// ==========================


const ideas =
document.querySelectorAll(".idea");



ideas.forEach(idea=>{


    idea.addEventListener("click",()=>{


        if(searchInput){


            searchInput.value =
            idea.innerText;


            searchImages();


        }


    });


});



// ==========================
// USER PREFERENCE
// ==========================


const savePreference =
document.getElementById("savePreference");


const preference =
document.getElementById("preference");



if(savePreference){


    savePreference.addEventListener("click",()=>{


        localStorage.setItem(
            "interest",
            preference.value
        );


        alert("Preference saved!");

    });


}