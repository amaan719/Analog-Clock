function updateClock(){
    const now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    // Analog
    const hourDeg = (h % 12) * 30 + m * 0.5;
    const minDeg = m * 6;
    const secDeg = s * 6;

    document.getElementById("hour").style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
    document.getElementById("minute").style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
    document.getElementById("second").style.transform = `translateX(-50%) rotate(${secDeg}deg)`;

    // Digital
    const ampm = h >= 12 ? "PM" : "AM"; 
    let hour12 = h % 12 || 12;

    document.getElementById("time").innerText = String(hour12).padStart(2, "0") + ":" + String(m).padStart(2, "0");
    document.getElementById("ampm").innerText = ampm;

    // Date format
    const options = {day: '2-digit', month: 'short', year: 'numeric'};
    document.getElementById("date").innerText = now.toLocaleDateString('en-GB', options);
}

setInterval(updateClock, 1000);
updateClock();