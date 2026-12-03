document.getElementById("kirim").onclick = function() {
var nama = document.getElementById("nama").value; var email = document.getElementById("email").value; var hp = document.getElementById("hp").value;
var ulasan = document.getElementById("ulasan").value; var rating = document.querySelector('input[name="r"]:checked');
if (nama == "") alert("Nama harus diisi");
else if (email == "" || email.indexOf("@") == -1) alert("Email tidak valid");
else if (hp == "" || isNaN(hp)) alert("No HP harus diisi angka");
else if (rating == null) alert("Pilih rating");
else if (ulasan == "") alert("Ulasan harus diisi");
else window.location.href = "tx.html?nama=" + encodeURIComponent(nama) + "&email=" + encodeURIComponent(email) + "&hp=" + encodeURIComponent(hp) + "&rating=" + rating.value + "&ulasan=" + encodeURIComponent(ulasan);
};
