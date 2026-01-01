const input = document.getElementById("wordInput");
const aftersearch = document.getElementsByClassName("aftersearch");
const searchBtn = document.getElementById("searchBtn");
const synonymList = document.getElementById("synonymList");
const meaningText = document.getElementById("meaningText");
searchBtn.addEventListener("click", async () => {
    aftersearch[0].style.display = "block";
    const mainInput = input.value.trim();
    const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${mainInput}`
    );
    const data = await response.json();
    if (
        !data[0]?.meanings?.[0]?.definitions?.[0]?.definition
    ) {
        meaningText.innerText = "Definition not found.";
    } else {
        meaningText.innerText =
            data[0].meanings[0].definitions[0].definition;
    }

    if (!data[0].meanings[0].synonyms || data[0].meanings[0].synonyms.length === 0) {
        synonymList.innerHTML = "<li>No synonyms found.</li>";
        input.value = "";
        return;
    }
    else {
        const synonyms = data[0].meanings[0].synonyms;
        console.log(synonyms);
        synonymList.innerHTML = "";
        const liItems = synonyms.map((synonym) => `<li>${synonym}</li>`).join("");
        synonymList.innerHTML = liItems;
        input.value = "";
    }
    
});


