let icon = document.querySelector( "#moon" );
let bg1 = document.querySelector( ".page" );

icon.onclick = function () {
  document.body.classList.toggle( "dark" );
  bg1.classList.toggle( "dark" ) ;
  if ( document.body.classList == "dark" ) {
    icon.classList="fa-solid fa-sun fa-lg"
  } else {
    icon.classList="fa-solid fa-moon fa-lg" 
  }

}