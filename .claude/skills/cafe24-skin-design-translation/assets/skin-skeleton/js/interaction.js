(function ($) {
  function revealOnScroll() {
    $(".js-reveal").each(function () {
      var $el = $(this);
      if ($el.hasClass("is-visible")) {
        return;
      }
      var rect = this.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        $el.addClass("is-visible");
      }
    });
  }

  $(function () {
    revealOnScroll();
    $(window).on("scroll", revealOnScroll);
  });
})(jQuery);
