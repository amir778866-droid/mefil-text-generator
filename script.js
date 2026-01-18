function formatUKDate(dateStr){
 const date = new Date(dateStr);
 const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
 const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
 const dayName = days[date.getDay()];
 const day = date.getDate();
 const month = months[date.getMonth()];
 const year = date.getFullYear();

 function suffix(d){
  if (d > 3 && d < 21) return 'th';
  switch (d % 10){
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
 }
 return `${dayName} ${day}${suffix(day)} ${month} ${year}`;
}

function generateText(){
 const rawDate = document.getElementById('date').value;
 const time = document.getElementById('time').value;
 const address = document.getElementById('address').value;
 const notes = document.getElementById('notes').value;

 const formattedDate = rawDate ? formatUKDate(rawDate) : "";

 let text =
`As-salāmu ʿalaykum wa raḥmatullāhi wa barakātuh 🌹

📿 Mehfil Announcement
Under the supervision of, Hazrat Khwaja Sufi RIAZ Ahmed Aslami Sahib

🗓️ ${formattedDate}
⏰ ${time}
📍 ${address}
`;

 if(notes.trim() !== ""){
  text += `
${notes}
`;
 }

 text += `

Your attendance is greatly appreciated.

Jazākallāhu Khayran.`;

 document.getElementById('output').textContent = text;
}

function copyText(){
 const output = document.getElementById('output');
 navigator.clipboard.writeText(output.textContent);
 alert("Text copied for WhatsApp");
}
