const mapViews = {
  all:
    "https://www.google.com/maps?output=embed&q=%EA%B0%95%EB%A6%89%20%EA%B2%BD%ED%8F%AC%ED%98%B8%20%EB%84%A4%EC%BD%94%EC%8A%A4%ED%85%8C%EC%9D%B4%20%EB%A3%A8%ED%97%A4%20%ED%92%80%EB%B9%8C%EB%9D%BC",
  day1:
    "https://www.google.com/maps?output=embed&saddr=%EA%B0%95%EB%A6%89%EC%97%AD&daddr=%EA%B0%95%EB%A6%89%EB%B6%88%EA%B3%A0%EA%B8%B0%20%EC%B4%88%EB%8B%B9%EC%A0%90%20to:%EA%B0%95%EB%A6%89%EC%A4%91%EC%95%99%EC%8B%9C%EC%9E%A5%20to:%EB%84%A4%EC%BD%94%EC%8A%A4%ED%85%8C%EC%9D%B4",
  day2:
    "https://www.google.com/maps?output=embed&saddr=%EB%84%A4%EC%BD%94%EC%8A%A4%ED%85%8C%EC%9D%B4&daddr=%EC%98%A4%EC%A3%BD%ED%97%8C%20to:%EA%B2%BD%ED%8F%AC%ED%98%B8%20to:%EA%B0%90%EC%9E%90%EB%B0%94%EC%9A%B0%20%EC%9E%A5%EC%B9%BC%EA%B5%AD%EC%88%98%20to:%EB%A3%A8%ED%97%A4%20%ED%92%80%EB%B9%8C%EB%9D%BC%20%EA%B0%95%EB%A6%89%20to:%EB%9D%BC%EA%BC%AC%EC%8B%9C%EB%82%98%EB%B0%94%EC%9D%B4%EC%9D%B4%EC%84%B1%EC%9A%A9",
  day3:
    "https://www.google.com/maps?output=embed&saddr=%EB%A3%A8%ED%97%A4%20%ED%92%80%EB%B9%8C%EB%9D%BC%20%EA%B0%95%EB%A6%89&daddr=%EC%B9%B4%ED%8E%98%20%ED%88%87%EB%A7%88%EB%A3%A8%20to:%EC%95%88%EB%AA%A9%ED%95%B4%EB%B3%80%20to:%EA%B0%95%EB%A6%89%EC%97%AD",
  ktx:
    "https://www.google.com/maps?output=embed&saddr=%EC%83%81%EB%B4%89%EC%97%AD&daddr=%EA%B0%95%EB%A6%89%EC%97%AD",
};

const iframe = document.querySelector("#trip-map");

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const mapKey = button.dataset.map;
    if (mapViews[mapKey]) {
      iframe.src = mapViews[mapKey];
    }
  });
});
