let duas = [
    {
        arabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ",
        meaning: "In the name of Allah, the Most Gracious, the Most Merciful",
        purpose: "Used before starting any work"
    },
    {
        arabic: "سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ",
        meaning: "Allah is pure and I praise Him",
        purpose: "For Tasbeeh and remembering Allah"
    },
    {
        arabic: "اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ",
        meaning: "O Allah, I ask You for Paradise",
        purpose: "For asking Jannah"
    },
    {
        arabic: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي",
        meaning: "O my Lord, forgive me and have mercy on me",
        purpose: "For forgiveness"
    },
    {
        arabic: "اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ",
        meaning: "O Allah, I seek refuge from worry and sadness",
        purpose: "For removing stress and sadness"
    },
    {
        arabic: "حَسْبِيَ اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ",
        meaning: "Allah is sufficient for me",
        purpose: "For trust in Allah"
    },
    {
        arabic: "لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
        meaning: "There is no god but You, I was among the wrongdoers",
        purpose: "For difficulties and problems"
    }
];

let index = 0;

function showDua() {
    document.getElementById("duaArabic").innerHTML = duas[index].arabic;
    document.getElementById("duaMeaning").innerHTML = duas[index].meaning;
    document.getElementById("duaPurpose").innerHTML = duas[index].purpose;
}

function nextDua() {
    index++;

    if (index >= duas.length) {
        index = 0;
    }

    showDua();
}

function prevDua() {
    index--;

    if (index < 0) {
        index = duas.length - 1;
    }

    showDua();
}

// first load
showDua();