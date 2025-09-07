let clockSpan = document.getElementById("clock");
function getTime() {
  let date = new Date();

  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();
  let Am_Pm = hours < 12 ? "am" : "pm";
  hours = hours % 12 || 12;
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  return hours + ":" + minutes + ":" + seconds + " " + Am_Pm;
}
setInterval(() => {
  clockSpan.innerText = getTime();
}, 1000);
