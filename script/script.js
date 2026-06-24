// Select the element with the class 'navbar' and assign it to the variable 'navbar'
let navbar = document.querySelector('.navbar');
// When the element with the id 'menu' is clicked, execute the following function
document.querySelector('#menu').onclick = () =>{
   // Toggle the 'active' class on the 'navbar' element (if it's present, remove it; if it's not present, add it)
  navbar.classList.toggle('active');
}
// When the window is scrolled, execute the following function
window.onscroll = () =>{
  // Remove the 'active' class from the 'navbar' element
  navbar.classList.remove('active');
}
// Initialize Swiper for the home slider
var swiper = new Swiper(".home-slider", {
  autoplay:{
    delay:7500,
    disableOnInteraction:false,
  },
  grabCursor:true,
  loop: true,
  centeredSlides:true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

// Initialize Swiper for the menu slider
var swiper = new Swiper(".menu-slider", {
  grabCursor:true,
  loop: true,
  autoHeight:true,
  centeredSlides:true,
  spaceBetwwen:20,// Typo: 'spaceBetween'
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
  },
});
// Select menu preview container and boxes
let previewContainer = document.querySelector('.menu-preview-container');
let previewBox = previewContainer.querySelectorAll('.menu-preview');
// Add click event listeners to each menu box
document.querySelectorAll('.menu .box').forEach(menu =>{
  menu.onclick = () =>{
    // Display the menu preview container
    previewContainer.style.display = 'flex';
    // Get the name attribute of the clicked menu box
    let name = menu.getAttribute('data-name');
    // Iterate over each menu preview box
    previewBox.forEach(preview =>{
       // Get the target attribute of the preview box
      let target = preview.getAttribute('data-target');
      // If the name matches the target, add the 'active' class to the preview box
      if(name == target){
        preview.classList.add('active');
      }
    });
  };
});
// Add click event listener to the close button of the menu preview container
previewContainer.querySelector('#close').onclick = () =>{
  // Hide the menu preview container
  previewContainer.style.display = 'none';
  // Remove the 'active' class from all preview boxes
  previewBox.forEach(close =>{
    close.classList.remove('active');
  });
};
