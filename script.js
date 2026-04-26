async function translateText() {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (!text) {
        alert("Enter text first");
        return;
    }

    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${text}&langpair=${source}|${target}`
        );

        const data = await response.json();
        document.getElementById("outputText").value =
            data.responseData.translatedText;

    } catch (error) {
        console.error(error);
        alert("Translation failed");
    }
}
