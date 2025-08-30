function hitungDiskon(){
  let inputDiskon = document.getElementById('diskon').value;
  let inputHarga = document.getElementById('harga'). value;
  
  
  let hitungDiskon = (inputDiskon/100)*inputHarga;
  let hargaDiskon = inputHarga - hitungDiskon;
  
  document.getElementById('hasil').innerHTML = "Harga yg dibayar Rp " + hargaDiskon;
  document.getElementById('setelahDiskon').innerHTML = "Diskon yg kamu didapat Rp " + hitungDiskon;
}