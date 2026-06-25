const form = document.getElementById("formData");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nama: document.getElementById("nama").value,
    sikap: document.getElementById("sikap").value,
    catatan: document.getElementById("catatan").value
  };

  try {

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbxx9_xpGc_u51kNrS5u-Hb8sXWsaXXY9vjdYtvAIZzWEwRryDDJ4wGI4jwZtL83126W/exec",
      {
        method: "POST",
        body: JSON.stringify(data)
      }
    );

    const result = await response.json();

    if (result.status === "success") {
      document.getElementById("status").innerHTML =
        "✅ Data berhasil disimpan";

      form.reset();
    } else {
      document.getElementById("status").innerHTML =
        "❌ Gagal menyimpan data";
    }

  } catch (error) {
    document.getElementById("status").innerHTML =
      "❌ Error koneksi";
  }
});