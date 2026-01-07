$(document).ready(function() {
    $(".search-icon").click(function() {
        $(".search-fade").fadeIn();

    });
    $(".search-close").click(function() {
        $(".search-fade").fadeOut();

    });

    // $("play-btn-icon").click(function(){
    //     $("video-background").addClass(video-overlay);
    // });

    $(".play-btn-icon").click(function() {
        $("body").addClass("vdo-back-fade");
    });

    $(".video-close").click(function() {
        $("body").removeClass("vdo-back-fade");
    });

    $(".play-btn-icon").click(function() {
        $(".video-close").fadeIn();
        //  $('body').addClass("overlay");
    });

    $(".video-close i").click(function() {
        $(".video-close").fadeOut();
        //   $('body').removeClass("overlay");

    });

    $(".bars").click(function() {
        $(".navigation").slideToggle("slow");

    });

    // $(".navigation ul li").click(function() {
    //     $(".dropdown").slideToggle("slow");

    // });

    // $('.dropdown').hide();
    // $(".navigation > ul > li").click(function() {
    //     $('.navigation ul li .dropdown')
    //     .not($(this).children('.dropdown')).slideUp();
    //     $(this).children(".dropdown").slideToggle("100");
    // });
  

    //$(".bars").click(function() {
      //  $(".navigation").fadeIn();
    //});

     //$(".bars").click(function() {
       // $(".navigation").fadeOut();
    //});

    $(".facty-service-list").slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay:true,
        //autoplaySpeed: 1000,
        dots: true,
        //Infinity: true,
        centerMode: true,
        centerPadding: '100px',
        responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          centerMode:false,
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow:1,
        }
      }
    ]
    });
   





    $('.arrow').on('click', function() {
        $('html, body').animate({
            scrollTop: $('html, body').offset().top,
        }, 2000);
    });

$(".main-clint-comment").slick({
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        dots: true,
        //Infinity: true,
        responsive:[
          {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          centerMode:false,
        }
      }
        ]
    });

    


});