module.exports = {
  day: (n) => `a.page-nav__day:nth-of-type(${n})`,
  seance: "a.movie-seances__time",
  freeSeat:
    ".buying-scheme__wrapper .buying-scheme__chair:not(.buying-scheme__chair_taken):not(.buying-scheme__chair_disabled)",
  selectedSeat: ".buying-scheme__wrapper .buying-scheme__chair_selected",
  button: ".acceptin-button",
  checkTitle: ".ticket__check-title",
  chairs: ".ticket__chairs",
  qr: ".ticket__info-qr",
};
