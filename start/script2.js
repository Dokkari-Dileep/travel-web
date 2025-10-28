// import { images } from "./images.js";

// const imagesDiv = document.querySelector(".images");
// const popupdiv = document.querySelector(".popupdiv");
// const menuIcon = document.querySelector("#menu-icon");
// const slidebar = document.querySelector(".slidebar");
// const bton = document.querySelector(".nav-btn1");
// bton.addEventListener("click", () => {
//   const name = document.querySelector("input[type=text]").value;
//   console.log("name");
// });
// menuIcon.addEventListener("click", () => {
//   slidebar.style.right = 0;
// });

// const imagesmap = images.map((image) => {
//   const div = document.createElement("div");
//   div.className = "divforimages";
//   const imageDiv = document.createElement("img");
//   imageDiv.src = image.src;
//   imageDiv.alt = image.alt;
//   imageDiv.className = image.class;
//   div.append(imageDiv);
//   return div;
// });
// imagesmap.forEach((imageDiv) => imagesDiv.append(imageDiv));

// let scrollContainer = document.querySelector(".home");
// let leftArrow = document.querySelector(".left-arrow");
// let rightArrow = document.querySelector(".right-arrow");

// scrollContainer.addEventListener("wheel", (e) => {
//   e.preventDefault();
//   scrollContainer.scrollLeft += e.deltaY;
// });
// rightArrow.addEventListener("click", () => {
//   scrollContainer.style.scrollBehaviour = "smooth";
//   scrollContainer.scrollLeft += 900;
// });

// leftArrow.addEventListener("click", () => {
//   scrollContainer.style.scrollBehaviour = "smooth";
//   scrollContainer.scrollLeft -= 900;
// });

// const loginButton = document.querySelector(".nav-btn1");

// loginButton.addEventListener("click", () => {
//   const divElement = document.createElement("div");
//   divElement.className = "popup";
//   divElement.innerHTML = `
//         <input type="email" placeholder = "enter your email">
//         <input type="password" placeholder = "enter your password">
//         <input type="submit" value="submit" class="submitButton">
//     `;
//   popupdiv.append(divElement);

//   const submitButton = divElement.querySelector(".submitButton");
//   submitButton.addEventListener("click", (e) => {
//     e.preventDefault();
//     const email = document.querySelector("input[type='email']").value;
//     const password = document.querySelector("input[type='password']").value;
//     if (email && password) {
//       alert("login succesfull");
//       popupdiv.removeChild(divElement);
//     } else {
//       alert("enter login details");
//     }
//   });
// });

function showAlert(event) {
  event.preventDefault(); // prevent form from refreshing
  alert("Form submitted successfully!");
}

// console.log("hi");
function showAlert(event) {
  alert("Your booking is being submitted...");
}
// console.log("hai");
