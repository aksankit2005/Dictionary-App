const input = document.querySelector("#word");
const btn = document.querySelector("#btn");

const wordName = document.querySelector("#word-name");
const meaning = document.querySelector("#meaning");
const partOfSpeech = document.querySelector("#part-of-speech");
const example = document.querySelector("#example");

btn.addEventListener("click", getMeaning);

async function getMeaning() {
    const word = input.value.trim();

    if (word === "") {
        alert("Please enter a word");
        return;
    }

    const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

    try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        wordName.innerHTML = data[0].word;
        meaning.innerHTML = data[0].meanings[0].definitions[0].definition;
        partOfSpeech.innerHTML = data[0].meanings[0].partOfSpeech;

        example.innerHTML =
            data[0].meanings[0].definitions[0].example ||
            "No example available";
    } catch (error) {
        wordName.innerHTML = "Word Not Found";
        meaning.innerHTML = "";
        partOfSpeech.innerHTML = "";
        example.innerHTML = "";
    }
}