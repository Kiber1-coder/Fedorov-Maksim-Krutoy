let compliments = [
    "С 8 марта! Здоровья, счастья любви",
    "С праздником тебя моя любимая мамулечка",
    "Самой красивой женщине на планете земля ля ля ля"
];

function generate() {
    let compliment = compliments[Math.floor(Math.random() * compliments.length)];
    document.getElementById("output").innerText = compliment;
}