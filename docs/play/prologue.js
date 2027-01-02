// Keep the web opening light. The full cinematic is local to desktop.
const splash=document.getElementById('load87');
const english=(()=>{try{return (localStorage.getItem('hardwood.language')??navigator.language).startsWith('en')}catch{return false}})();
if(english&&splash){
 splash.querySelector('b').textContent='Your turn to rewrite history';
 splash.querySelector('small').textContent='Preparing the league · Saves stay in this browser';
}
function done(ready){
 splash?.remove();
 if(typeof ready==='function')ready();
}
export const prologue={start:done,bypass:()=>done()};
