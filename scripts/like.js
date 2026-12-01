document.querySelectorAll(".card__actions").forEach((actions) => {
  const heart = actions.querySelector(".like-icon");
  const iconButton = actions.querySelector(".card__icon-button");
  const likeButton = actions.querySelector(".card__like-button");
  const label = likeButton.querySelector(".button__text");

  function toggleIsLiked() {
    const liked = heart.classList.toggle("is-liked");
    iconButton.setAttribute("aria-pressed", String(liked));
    likeButton.setAttribute("aria-pressed", String(liked));
    label.textContent = liked ? "Unlike" : "Like";
  }

  iconButton.addEventListener("click", toggleIsLiked);
  likeButton.addEventListener("click", toggleIsLiked);
});

const dialog = document.querySelector("#memory");
document.querySelector(".save__button").addEventListener("click", () => {
  dialog.showModal();
});
