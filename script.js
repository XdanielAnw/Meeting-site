document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll(".star");
  const checkGo = document.getElementById("go");
  const checkNotCute = document.getElementById("not-cute");

  let rating = 0;

  // Рейтинг — как в исходнике
  document.forms["star-rating-form"]?.["star-radio"]?.forEach((star) => {
    star.addEventListener("change", sendData);
  });

  stars.forEach((star, index) => {
    star.addEventListener("click", () => {
      rating = index + 1;
      stars.forEach((s, i) => s.classList.toggle("active", i <= index));
      sendData();
    });
  });

  checkGo.addEventListener("change", sendData);
  checkNotCute.addEventListener("change", sendData);

  async function sendData() {
    const data = {
      rating,
      go: checkGo.checked,
      notCute: checkNotCute.checked,
    };

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyoo10ngKlJRoiyxz-MkVGr0DU9AEH6OYWLnN2sl1hRc-EHnjswE2-YXRZJaVz2sbLc-g/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );
      console.log("✅ Данные отправлены:", data);
    } catch (err) {
      console.error("Ошибка отправки:", err);
    }
  }
});
