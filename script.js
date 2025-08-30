function hitungDiskon(){
  let inputDiskon = document.getElementById('diskon').value;
  let inputHarga = document.getElementById('harga'). value;
  
  
  let hitungDiskon = (inputDiskon/100)*inputHarga;
  let hargaDiskon = inputHarga - hitungDiskon;
  
  document.getElementById('hasil').innerHTML = "Harga setelah didiskon adalah Rp " + hargaDiskon;
  document.getElementById('setelahDiskon').innerHTML = "Diskon yg kamu dapat sebesar Rp " + hitungDiskon;
}