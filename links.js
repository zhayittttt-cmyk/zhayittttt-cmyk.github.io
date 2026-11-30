// Links in the page content change colour once clicked (the class "clicked",
// coloured by --clicked in style.css). Nothing is stored, so a refresh turns
// them blue again.
(function () {
  function mark(event) {
    var link = event.target.closest && event.target.closest("main a[href]");
    if (link) link.classList.add("clicked");
  }
  document.addEventListener("click", mark);
  document.addEventListener("auxclick", function (event) {
    if (event.button === 1) mark(event);   // middle-click, which opens a new tab
  });
})();
