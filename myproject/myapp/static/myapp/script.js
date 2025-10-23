function showAlert() {
    alert("Hello from JavaScript!");
}

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');

var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/YOUR_TAWK_ID';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
// hero page
//--------------------------------------------------------------------------------------------------------------------------------------------------
const keywords = [
    "Wedding Planner",
    "Corporate Events",
    "Birthday Parties",
    "DJ & Lighting",
    "Catering",
    "Photography",
    "Venue Booking"
  ];

  // Typing animation for the small hint text
  const typedHint = document.getElementById('typedHint');
  const input = document.getElementById('searchInput');

  let kIndex = 0, charIndex = 0, deleting = false;
  const typingSpeed = 70;      // typing speed in ms
  const pauseAfter = 1200;     // pause before deleting
  const pauseBefore = 400;     // pause before typing again

  function typeLoop(){
    const word = keywords[kIndex];
    if(!deleting){
      // add char
      typedHint.innerHTML = `Searching for <strong>${word.slice(0, charIndex + 1)}</strong>`;
      input.setAttribute('placeholder', word.slice(0, charIndex + 1) + '...');
      charIndex++;
      if(charIndex === word.length){
        deleting = true;
        setTimeout(typeLoop, pauseAfter);
      } else {
        setTimeout(typeLoop, typingSpeed);
      }
    } else {
      // remove char
      typedHint.innerHTML = `Searching for <strong>${word.slice(0, charIndex - 1)}</strong>`;
      input.setAttribute('placeholder', word.slice(0, charIndex - 1) + '...');
      charIndex--;
      if(charIndex === 0){
        deleting = false;
        kIndex = (kIndex + 1) % keywords.length;
        setTimeout(typeLoop, pauseBefore);
      } else {
        setTimeout(typeLoop, typingSpeed / 1.2);
      }
    }
  }

  // start typing after small delay
  setTimeout(typeLoop, 700);

  // helper: fill input and submit (mock)
  function fillAndSearch(term){
    input.value = term;
    submitSearch();
  }

  function submitSearch(){
    const q = input.value || input.getAttribute('placeholder') || '';
    // Replace this with real search navigation or API call
    alert('Searching for: ' + q.replace('...', ''));
  }

  // Accessibility: hide sr-only class styles (visually hidden)
  const style = document.createElement('style');
  style.innerHTML = `.sr-only{position:absolute !important; width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}`;
  document.head.appendChild(style);
  function fillAndSearch(keyword) {
  document.getElementById("searchInput").value = keyword;
  submitSearch();
}

function submitSearch() {
  const query = document.getElementById("searchInput").value.trim();
  if (query) {
    alert("Searching for: " + query);
  }
}
