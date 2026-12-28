/** Counts the price page and its button once per browser, anonymously. */
export function countPriceEvent(event: "seen" | "clicked") {
  const key = `pp-price-${event}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "1");
  } catch {
    return;
  }
  const retryLater = () => {
    try {
      localStorage.removeItem(key);
    } catch {
      /* Counting never gets in the learner's way. */
    }
  };
  fetch(`${import.meta.env.BASE_URL}api/price-interest`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event }),
    keepalive: true,
  })
    .then((response) => {
      if (!response.ok) retryLater();
    })
    .catch(retryLater);
}
