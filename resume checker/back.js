function checkResume() {

    let resume = document.getElementById("resume").value.toLowerCase();

    let job = document.getElementById("job").value.toLowerCase();

    let words = job.split(" ");

    let match = 0;

    for(let i = 0; i < words.length; i++) {

        if(resume.includes(words[i])) {
            match++;
        }
    }

    let score = Math.floor((match / words.length) * 100);

    document.getElementById("result").innerHTML =
    "ATS Score: " + score + "%";
}