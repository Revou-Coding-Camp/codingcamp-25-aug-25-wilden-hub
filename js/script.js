greet();

function greet(){
    //get username
    let username = prompt("Please enter your name: ");

    //display username
    document.getElementById('username').innerText = username;
}


function validateForm(){
    //get name input
    let nama = document.getElementById('nama-input').value.trim();
    //validate name
    if (nama === ""){
        alert("Nama Harus diisi !");
    } else {
        alert("Thankyou " + nama);
    } 
    
    //get tanggal input
    let tanggal = document.getElementById('tanggal-input').value.trim();
    //validate tanggal
    if (tanggal === "") {
        alert("Tanggal lahir harus diisi");
    } else {
        alert("Tanggal tercatat: " + tanggal);
    }

    //get gender input
    // let gender = document.getElementsById('gender-input').ariaValueMax;
    const gender = document.querySelector('input[name"gender-input"]:checked').value;
    //validate gender
    if(gender.value ==="") {
        alert("Jenis Kelamin harus diisi");
    } else {
        alert("jenis Kelamin tercatat: " + gender);
    }

    //get pesan input
    let pesan = document.getElementById('pesan-input').value.trim();
    //validate pesan
    if(pesan === "") {
        alert("Pesan harap diisi !");
    } else {
        alert("Pesan anda :" + pesan);
    }

    //display isi pesan
    document.getElementById('result-nama').value.trim()= nama;
    document.getElementById('result-tanggal').value.trim()= tanggal;
    document.getElementById('result-gender').value.trim()= gender;
    document.getElementById('result-pesan').valu.trim()= pesan;
}


