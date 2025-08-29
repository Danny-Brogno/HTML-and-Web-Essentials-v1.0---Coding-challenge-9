// HEADER DROPDOWN MENU START

function showAndHide() {
  $(".dropdown").toggleClass("hide");
  $(".dropdown").toggleClass("menu-on");
  $(".drop-links").toggleClass("menu-off");
  $("main").toggleClass("blur");
};

function leaveMenu() {
  $(".dropdown").addClass("hide");
};

// HEADER DROPDOWN MENU END

// Scroll to the top START

function scrollToTheTop() {
  $("html, body").animate({scrollTop: 0}, 500);
  return false;
};

// Scroll to the top END

// POPUP EFFECT - CONTACT FORM - START

/* Open */
function openNav() {
  $("#myNav").css({display: "block", height: "100%"});
  $("body").addClass("overflow-hidden");
}

/* Close */
function closeNav() {
  $("#myNav").css({display: "block", height: "0%"});
  $("body").removeClass("overflow-hidden");
}

// POPUP EFFECT - CONTACT FORM - END

/* INIT */
function init () {
  // NAVBAR MENU
  $(".fa-bars").click(showAndHide);
  $(".dropdown").mouseleave(leaveMenu);
  // CONTACT US POPUP (ON AND OFF)
  $(".contact-now").click(openNav);
  $(".closebtn").click(closeNav);
  // SCROLL TO THE TOP
  $(".scroll-top-btn ul").click(scrollToTheTop);
};

$(document).ready(init);