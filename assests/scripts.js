 // Get the element to manipulate Change the text
document.getElementsByClassName("Dom_Header")[0].innerHTML = "I am learning about the DOM and Events in JavaScript!";

// change the entire element to a different element
document.getElementsByClassName("Dom_Header")[0].outerHTML = "<h6 class='Dom_Header'>I am learning about the DOM and Events in JavaScript!</h6>";

// changing content of the first paragraph
document.getElementById("first_paragraph").textContent = "My DOM manipulation skills are improving!";