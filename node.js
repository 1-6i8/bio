async function getCat() {
    try {
        const response = await fetch(
            "https://api.thecatapi.com/v1/images/search?limit=1"
        );

        const data = await response.json();
        const myImg = document.getElementById("myImg");
        myImg.src = data[0].url;
        myImg.style.height = "350px"
        myImg.style.display = "block";

    } catch (error) {
        console.error(error);
    }
}

getCat();