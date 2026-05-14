$(function() {
  // jQueryを記述
  $(window).mousemove(function(e) {
    $("p").html("X:" + e.pageX + "px y:" + e.pageY + "px");
  });
});