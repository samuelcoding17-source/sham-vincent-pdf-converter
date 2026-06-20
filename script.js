let imageInput = document.getElementById("imageInput");
let preview = document.getElementById("preview");

let convertBtn = document.getElementById("convertBtn");
let downloadBtn = document.getElementById("downloadBtn");

let imageData = "";

let pdfFile = null;



// IMAGE UPLOAD

imageInput.addEventListener("change", function(){


    let file = this.files[0];


    if(file){


        let reader = new FileReader();



        reader.onload = function(e){


            imageData = e.target.result;


            preview.src = imageData;


            preview.style.display = "block";


        }



        reader.readAsDataURL(file);


    }


});






// CONVERT PDF


convertBtn.addEventListener("click", function(){


    if(imageData === ""){


        alert("Please choose JPG image");


        return;


    }





    const { jsPDF } = window.jspdf;



    let pdf = new jsPDF();



    pdf.addImage(

        imageData,

        "JPEG",

        10,

        10,

        190,

        0

    );




    pdfFile = pdf;



    document.getElementById("pdfArea").innerHTML =

    `

    <h3>PDF Ready ✅</h3>

    <p>

    Shha editor jpg to pdf converter.pdf

    </p>

    `;



});







// DOWNLOAD BUTTON


downloadBtn.addEventListener("click",function(){



    if(pdfFile == null){


        alert("First convert image to PDF");


        return;


    }




    pdfFile.save(

    "Shha editor jpg to pdf converter.pdf"

    );



});