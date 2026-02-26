function calculateAge() {

    let dobInput = document.getElementById("dob").value;

    if (dobInput === "") {
        alert("Please select your date of birth!");
        return;
    }

    let birthDate = new Date(dobInput);
    let today = new Date();

    if (birthDate > today) {
        alert("Date of birth cannot be in the future!");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
        `You are ${years} Years, ${months} Months, and ${days} Days old.`;
}

function resetCalculator() {
    document.getElementById("dob").value = "";
    document.getElementById("result").innerHTML = "";
}

document.getElementById("result").innerHTML =
    `<p>You are</p>
     <h2>${years} Years</h2>
     <p>${months} Months and ${days} Days old</p>`;


    

    function calculateAge() {

        let dobInput = document.getElementById("dob").value;
    
        if (dobInput === "") {
            alert("Please select your date of birth!");
            return;
        }
    
        let birthDate = new Date(dobInput);
        let today = new Date();
    
        if (birthDate > today) {
            alert("Date of birth cannot be in the future!");
            return;
        }
    
        // ---- EARTH AGE CALCULATION ----
        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();
    
        if (days < 0) {
            months--;
            let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }
    
        if (months < 0) {
            years--;
            months += 12;
        }
    
        // ---- TOTAL DAYS LIVED ----
        let timeDiff = today - birthDate;
        let totalDays = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    
        // ---- NEXT BIRTHDAY COUNTDOWN ----
        let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    
        if (nextBirthday < today) {
            nextBirthday.setFullYear(today.getFullYear() + 1);
        }
    
        let daysLeft = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
    
        // ---- ZODIAC SIGN ----
        let zodiacSign = getZodiac(birthDate.getDate(), birthDate.getMonth());
        changeBackground(zodiacSign);

    
    
        // ---- AGE ON OTHER PLANETS ----
        let mercuryAge = (years / 0.24).toFixed(1);
        let venusAge = (years / 0.62).toFixed(1);
        let marsAge = (years / 1.88).toFixed(1);
        let jupiterAge = (years / 11.86).toFixed(1);
    
        // ---- DISPLAY RESULT ----
        document.getElementById("result").innerHTML = `
            <p><strong>${years}</strong> Years 
            <strong>${months}</strong> Months 
            <strong>${days}</strong> Days</p>
    
            <p>Total Days Lived: <strong>${totalDays}</strong> days</p>
    
            <p>Next Birthday in: <strong>${daysLeft}</strong> days 🎉</p>
    
            <p>Zodiac Sign: 
            <strong>${zodiacSign} ${getZodiacEmoji(zodiacSign)}</strong></p>
    
            <hr>
    
            
        `;
    }

    
    
    
    
    // ---- ZODIAC FUNCTION ----
    function getZodiac(day, month) {
    
        const zodiac = [
            ["Capricorn", 19],
            ["Aquarius", 18],
            ["Pisces", 20],
            ["Aries", 19],
            ["Taurus", 20],
            ["Gemini", 20],
            ["Cancer", 22],
            ["Leo", 22],
            ["Virgo", 22],
            ["Libra", 22],
            ["Scorpio", 21],
            ["Sagittarius", 21],
            ["Capricorn", 31]
        ];
    
        return (day > zodiac[month][1])
            ? zodiac[month + 1][0]
            : zodiac[month][0];
    }

   

    
    
    // ---- RESET FUNCTION ----
    function resetCalculator() {
        document.getElementById("dob").value = "";
        document.getElementById("result").innerHTML = "";
    }
  
    // Change Background Based on Zodiac
function changeBackground(sign) {

    document.body.classList.remove(
        "aries","taurus","gemini","cancer","leo","virgo",
        "libra","scorpio","sagittarius","capricorn",
        "aquarius","pisces"
    );

    let zodiacClass = sign.toLowerCase();
    document.body.classList.add(zodiacClass);
}


// Zodiac Emoji Function
function getZodiacEmoji(sign) {

    const emojis = {
        Aries: "♈",
        Taurus: "♉",
        Gemini: "♊",
        Cancer: "♋",
        Leo: "♌",
        Virgo: "♍",
        Libra: "♎",
        Scorpio: "♏",
        Sagittarius: "♐",
        Capricorn: "♑",
        Aquarius: "♒",
        Pisces: "♓"
    };

    return emojis[sign] || "";
}


function toggleSpaceMode() {

    const body = document.body;
    const button = document.getElementById("spaceToggle");

    body.classList.toggle("space-mode");

    if (body.classList.contains("space-mode")) {
        button.innerText = "🌞 Normal Mode";
    } else {
        button.innerText = "🌌 Space Mode";
    }
}


function calculatePlanetAge() {

    let dobInput = document.getElementById("planetDob").value;

    if (dobInput === "") {
        alert("Please select your date of birth!");
        return;
    }

    let birthDate = new Date(dobInput);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();

    let mercuryAge = (years / 0.24).toFixed(1);
    let venusAge = (years / 0.62).toFixed(1);
    let marsAge = (years / 1.88).toFixed(1);
    let jupiterAge = (years / 11.86).toFixed(1);

    document.getElementById("planetResult").innerHTML = `
        <h3>Your Planetary Age</h3>
        <p>☿ Mercury: <strong>${mercuryAge}</strong> years</p>
        <p>♀ Venus: <strong>${venusAge}</strong> years</p>
        <p>♂ Mars: <strong>${marsAge}</strong> years</p>
        <p>♃ Jupiter: <strong>${jupiterAge}</strong> years</p>
    `;
}




