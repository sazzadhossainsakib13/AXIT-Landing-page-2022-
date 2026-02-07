var $grid = $('.grid').isotope({

});

// filter items on button click
  $('.item-list').on( 'click', 'a', function() {
    $(this).addClass('active').siblings().removeClass('active');
  var filterValue = $(this).attr('data-filter');
  $grid.isotope({ filter: filterValue });
});

$('.grid').isotope({
  itemSelector: '.titem',
  percentPosition: true,
  masonry: {
  // use outer width of grid-sizer for columnWidth
  columnWidth: '.tab-contant'
  }
});


$('.owl-carousel').owlCarousel({
  loop:true,
  margin:10,
  nav:false,
  dots:false,
  autoplay:true,
  responsive:{
      0:{
          items:1
      },
      600:{
          items:2
      },
      1000:{
          items:3
      }
  }
})


new WOW().init();