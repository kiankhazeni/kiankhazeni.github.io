
function bigger() {
 
  document.getElementById("text").style.fontSize = "24pt";
}


function fancify() {
  var textArea = document.getElementById("text");

  if (document.getElementById("fancy").checked) {
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}


function moo() {
  var textArea = document.getElementById("text");
  var str = textArea.value.toUpperCase();

  var sentences = str.split(".");
  for (var i = 0; i < sentences.length - 1; i++) {
    if (sentences[i].trim() !== "") {
      sentences[i] = sentences[i] + "-Moo";
    }
  }

  textArea.value = sentences.join(".");
}