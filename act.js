function showInfo(name) {
    let info = "";

    if (name === "Nayanthara") {
        info = "Nayanthara is a leading actress in Tamil cinema, known as Lady Superstar.";
    } 
    else if (name === "Trisha") {
        info = "Trisha is one of the top actresses in South India with many hit films.";
    } 
    else if (name === "Samantha") {
        info = "Samantha is a popular actress known for Tamil and Telugu films.";
    } 
    else if (name === "Keerthy Suresh") {
        info = "Keerthy Suresh won a National Award for her performance in Mahanati.";
    } 
    else if (name === "Tamannaah") {
        info = "Tamannaah is a famous actress known for both Tamil and Hindi films.";
    }

    document.getElementById("infoBox").innerHTML = `
        <h2>${name}</h2>
        <p>${info}</p>
    `;
}