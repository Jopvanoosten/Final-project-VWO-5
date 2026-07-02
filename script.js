const modalCount = 3;
for (let i = 1; i <= modalCount; i++) {
  const num = String(i).padStart(2, "0");
  const modal = document.getElementById(`myModal${num}`);
  const img = document.getElementById(`myImg${num}`);
  const modalImg = document.getElementById(`img${num}`);
  const captionText = document.getElementById(`caption${num}`);
  if (!modal || !img || !modalImg || !captionText) continue;
  img.onclick = function() {
    modal.style.display = "block";
    modalImg.src = this.src;
    modalImg.alt = this.alt;
    captionText.innerHTML = this.alt;
  };
  modal.onclick = function(event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
}
