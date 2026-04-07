// Kashmir Tourism JavaScript

// explore button redirect

function explore()
{
alert("Opening Tourist Places");

window.location="places.html";
}


// booking form validation

function validateBooking()
{

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let date=document.getElementById("date").value;


if(name=="")
{
alert("Please enter name");
return false;
}

if(email=="")
{
alert("Please enter email");
return false;
}

if(date=="")
{
alert("Select travel date");
return false;
}

alert("Tour Booked Successfully");

return true;

}



// welcome message

window.onload=function()
{

console.log("Welcome to Kashmir Tourism Website");

}



// dark mode feature

function darkMode()
{

document.body.style.background="black";
document.body.style.color="white";

}



// light mode

function lightMode()
{

document.body.style.background="white";
document.body.style.color="black";

}



// gallery zoom effect

let images=document.querySelectorAll(".gallery img");

for(let i=0;i<images.length;i++)
{

images[i].addEventListener("mouseover",function()
{

this.style.transform="scale(1.2)";
this.style.transition="0.3s";

});

images[i].addEventListener("mouseout",function()
{

this.style.transform="scale(1)";

});

}



// date check function

function checkDate()
{

let today=new Date();
console.log(today);

}



// random tourism tip

function tourismTip()
{

let tips=[
"Visit Dal Lake in evening",
"Try Kashmiri food",
"Take Shikara ride",
"Visit Gulmarg snow valley"
];

let random=Math.floor(Math.random()*tips.length);

alert(tips[random]);

}



// greeting system

function greeting()
{

let hour=new Date().getHours();

if(hour<12)
alert("Good Morning Tourist");

else if(hour<18)
alert("Good Afternoon Tourist");

else
alert("Good Evening Tourist");

}



// scroll effect

window.onscroll=function()
{

console.log("User is scrolling");

}



// contact message

function sendMessage()
{

alert("Message Sent Successfully");

}



// page load greeting

greeting();



// tourism tip after 5 seconds

setTimeout(tourismTip,5000);