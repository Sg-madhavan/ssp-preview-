(function ($) {
  "use strict";

  // Spinner
  var spinner = function () {
    setTimeout(function () {
      if ($("#spinner").length > 0) {
        $("#spinner").removeClass("show");
      }
    }, 1);
  };
  spinner();

  // Initiate the wowjs
  new WOW().init();

  // Sticky Navbar
  // $(window).scroll(function () {
  //   if ($(this).scrollTop() > 300) {
  //     $(".sticky-top").addClass("bg-white shadow-sm");
  //   } else {
  //     $(".sticky-top").removeClass("bg-white shadow-sm");
  //   }
  // });

  // Facts counter
  $('[data-toggle="counter-up"]').counterUp({
    delay: 10,
    time: 2000,
  });

  // Experience
  $(".experience").waypoint(
    function () {
      $(".progress .progress-bar").each(function () {
        $(this).css("width", $(this).attr("aria-valuenow") + "%");
      });
    },
    { offset: "80%" }
  );

  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });

  // Modal Video
  var $videoSrc;
  $(".btn-play").click(function () {
    $videoSrc = $(this).data("src");
  });
  console.log($videoSrc);
  $("#videoModal").on("shown.bs.modal", function (e) {
    $("#video").attr(
      "src",
      $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0"
    );
  });
  $("#videoModal").on("hide.bs.modal", function (e) {
    $("#video").attr("src", $videoSrc);
  });

  // Testimonial carousel
  $(".testimonial-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1000,
    items: 1,
    loop: true,
    dots: false,
    nav: true,
    navText: [
      '<i class="bi bi-arrow-left"></i>',
      '<i class="bi bi-arrow-right"></i>',
    ],
  });
  
})(jQuery);


const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;

// Load previously selected theme
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    html.classList.add("dark-mode");
}

function updateButton() {
    const isDark = html.classList.contains("dark-mode");

    themeToggle.innerHTML = isDark
        ? '<i class="bi bi-sun-fill"></i> Light Mode'
        : '<i class="bi bi-moon-stars-fill"></i> Dark Mode';

    themeToggle.setAttribute("aria-pressed", isDark);
}

updateButton();

// Toggle theme when clicked
themeToggle.addEventListener("click", function () {

    html.classList.toggle("dark-mode");

    const isDark = html.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateButton();
});