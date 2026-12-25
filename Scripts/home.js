
document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".explore").forEach((button) => {
        button.addEventListener("click", () => {
            window.location.href = "./explore.html";
        });
    });

    document.querySelectorAll(".startJourney").forEach((button) => {
        button.addEventListener("click", () => {
            window.location.href = "./JoinSkillSwap.html";
        });
    });

   document.querySelector(".howitworks").addEventListener("click", () => {
            window.location.href = "./HowItWorks.html";
        });

  const feature_exchange= [
   {
    img: `src="https://images.unsplash.com/photo-1573497019236-17f8177b81e8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Amina"`,
    h2: "Amina",
    p: "Amina designs mobile app interfaces and wants to learn how to illustrate custom icons. She can teach Figma prototyping and user testing in return for digital drawing basics.",
    span1: "Offered: UI/UX design",
    span2: "Wanted: Digital illustration"
  },
  {
    img: `src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Zain"`,
    h2: "Zain",
    p: "Zain produces acoustic music tracks and wants to build a personal portfolio website. He can teach audio mixing and guitar chords in exchange for front-end coding help.",
    span1: "Offered: Audio production",
    span2: "Wanted: Web design"
  },
  {
    img: `src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Nadia"`,
    h2: "Nadia",
    p: "Nadia manages social media campaigns and wants to improve her data analysis skills. She can teach content strategy and copywriting in return for Excel and SQL fundamentals.",
    span1: "Offered: Digital marketing",
    span2: "Wanted: Data analytics"
  }
];

    
    i=0;

    const sketchCard = document.querySelector(".sketch-card");
    function updateCard(){
   
                const imageContainer=document.querySelector(".sketch-pic");
               imageContainer.innerHTML=`<img ${feature_exchange[i].img}/>`;

               const heading2=document.querySelector(".sketch-name");
               heading2.innerHTML=`<h2>${feature_exchange[i].h2}</h2>`

               const paragraph=document.getElementById("para");
               paragraph.innerHTML=`${feature_exchange[i].p}`

               const offer=document.getElementById("Offered");
               offer.innerHTML=`<span>${feature_exchange[i].span1}`
            
                const response=document.getElementById("response");
               response.innerHTML=`<span>${feature_exchange[i].span2}`
            i=i<feature_exchange.length-1?i+1:i=0;
}
   let intervalId=setInterval(()=>{updateCard()},[10000])

   sketchCard.addEventListener("mouseenter",()=>{
    clearInterval(intervalId)
   })

  sketchCard.addEventListener("mouseleave", () => {
  clearInterval(intervalId);
  intervalId = setInterval(updateCard, 4000);
  });

    });
