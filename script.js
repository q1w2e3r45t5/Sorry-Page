function showEnvelope(){

    document.getElementById("home").classList.add("hidden");

    document.getElementById("envelopePage")
    .classList.remove("hidden");

}



function openLetter(){

    document.getElementById("envelopePage")
    .classList.add("hidden");


    document.getElementById("letterPage")
    .classList.remove("hidden");


    typeLetter();

}



function typeLetter(){

    let text =
    "I am really sorry for what happened. I know my actions may have hurt you. I don't want to make excuses. I just want you to know that I truly value you and our bond. I LOVE YOU❤️";


    let i = 0;


    let speed = 40;


    let output = document.getElementById("letter");


    function typing(){

        if(i < text.length){

            output.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, speed);

        }

    }


    typing();

}
