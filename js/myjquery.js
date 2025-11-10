// $(document).ready(function () {

const { text } = require("express");




//     // $('p').click(function () {

//     //     console.log('you clicked on p');
//     //     $(this).hide();

//     // })


//     // There are 3 main types of selectors in jQuery
//     // 1- Element selector
//     // 2- id selector
//     // 3- class selector


//     // 1- Element selector
//     // $('p:odd').click(function () {

//     //     console.log('you clicked on p');
//     //     //   $('*').hide();

//     // })


//     // 2- id selector
//     // $('#second').click(function () {

//     //     console.log('you clicked on id p');

//     // })


//     // 3- class selector
//     //  $('.odd').click(function () {

//     //     console.log('you clicked on class p');

//     // })


//     // others selectors
//     // $('*').click();
//     // $('p:odd').click();


//   // $("p").click(function(){
//   //   console.log('You clicked on p', this);
//   // })






//     $('p').dblclick(function () {
//          console.log('You double clicked on p');
//     });

// });



$(document).ready(function () {

  // $('p').click(function () {
  //     console.log('Clicked');
  // });

  // $('p').dblclick(function () {
  //     console.log('you Double Clicked on p');
  // });

  // $('p').mouseenter(function () {
  //     console.log('Mouse Enter');
  // });

  // $('p').mouseleave(function () {
  //     console.log('Mouse Leave');
  // });

  //       $('p').hover(function () {
  //       console.log('you hoverd on p');
  //   },
  //   function(){
  //     console.log("Thanks for coming")
  //   }

  // );


  // $('p').on(

  //   {

  //     click: function () {
  //       console.log('Thanks for clicking', this);
  //     },

  //     mouseleave: function () {
  //       console.log('mouseleave');
  //     }


  //   })

// $('#wiki').hide(1000, function(){
//   console.log('Hidden');
// });

// $('#wiki').show(1000, function(){
//   console.log('show');
// });


// $('#but').click( function(){
//   $('#wiki').fadeOut(1000)
// }) 


// fadeIn()
// fadeOut()
// fadeToggle()
// fadeTo()


// Slide Methods - 
// $('#wiki').slideUp(3000, function(){
 
// })
// $('#wiki').slideDown(3000, function(){

// })
// $('#but').click(function(){

// $('#wiki').slideToggle(3000);

// })





// $('#img').mouseenter(function(){

//   $('#img').fadeOut(1000);
// });
 
// $('#img').mouseleave(function(){

//   $('#img').fadeIn(1000);
// })
 


// Animate Function In Jquery





$('#wiki').animate({
  opacity: 0.3,
  height: '150px',
  width: '350px'


}, 3000 )


// $('#wiki').animate({opacity:0.3},1000);
// $('#wiki').animate({opacity:0.6},4000);
// $('#wiki').animate({height:'150px'},3000);
// $('#wiki').animate({width:'350px'},4000);



// .stop(); for all element
// .val(); use with input
// .html() use for html element
// .empty() use for empty
// .remove() use for remove 
// .text() for fetching text
// .addClass()
// .removeClass()
// .css()














});
