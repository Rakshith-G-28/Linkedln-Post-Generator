
let btn = document.querySelector("#generateBtn");
let input = document.querySelector("#prompt");
let output = document.querySelector("#output");
let copy = document.querySelector("#copyBtn");

btn.addEventListener("click",getDataBack);

async function getDataBack() {
    
  try{ 

     let res = await fetch("https://linkedln-post-generator-1.onrender.com/",{

        method : "POST",
        headers : {
             "Content-Type" : "application/json"
        },

        body : JSON.stringify({prompt : input.value})

      });

     let data = await res.json();
     output.innerText = data;
  }

  catch(error) {
      output.innerText = "Something Went Wrong";
  }


}

copy.addEventListener("click", async () => {

    await navigator.clipboard.writeText(
        output.innerText 
    );

    alert("Copied successfully!");
});


