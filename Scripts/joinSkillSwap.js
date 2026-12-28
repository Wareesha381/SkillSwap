document.addEventListener("DOMContentLoaded",()=>{
  document.querySelector(".Get-Started").addEventListener("click",()=>{
    window.location.href="./JoinSkillSwap.html#form-card-heading";
  });
    let details=[]
    const error=document.querySelector(".already-exists")
    let offerSkillsByUse=[];
        let offerSkillsToLearn=[];

    restoringFromLocalStorage(details)

    document.querySelectorAll('input[name="skills"]').forEach((checkbox) => {
      
       checkbox.addEventListener("change",  ()=>{
        offerSkillsByUse=offerSkills()

      });
      });

       document.querySelectorAll('input[name="learn"]').forEach((checkbox) => {
        checkbox.addEventListener("change", ()=>{
          offerSkillsToLearn=learnSkill()
        });
      });

    document.querySelector(".secondary-button").addEventListener("click",()=>{
                error.innerHTML=""
           })

    document.querySelector(".primary-button").addEventListener("click",(e)=>{
             e.preventDefault(); 

       const fullname= document.getElementById("fullName").value.trim();
       const email= document.getElementById("email").value.trim();
       const age=document.getElementById("ageGroup").value.trim();
       const usercountry=document.getElementById("country").value.trim();

        if (fullname === "" || email === "" || age === "" || usercountry === "") {
      alert("Please fill in all fields.");
      return;
    }

    if(existingUser(details,error,email)===true){
      return;
    }
    
        error.innerHTML=""

               const add_interest= additionalInterest();
  const interest=document.getElementById("additionalInterests")
interest.value="";
       storingSucessfulUserDetails(fullname,email,age,usercountry,details,offerSkillsByUse,offerSkillsToLearn,add_interest);
      
    });

})

const restoringFromLocalStorage=(details)=>{

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    try {
      const item = JSON.parse(localStorage.getItem(key));
        details.push(item);
    } catch (err) {
        console.warn(err);
        
    }
  }
}

const existingUser=(details,error,email)=>{
  let  found=false;
  
  for(let users of details){
          let objects=users;
          if(objects.Email===email){
            error.innerHTML="User already exists"
            error.style.color="Red"
            found=true;

            break;
          }
    }
    return found
} 

const storingSucessfulUserDetails=(fullname,email,age,usercountry,details,offerSkillsByUse,offerSkillsToLearn,add_interest)=>{

  const userData={
        id:"user_"+Date.now().toString(36)+(Math.random()*90000000).toString(36),
        name:fullname,
        Email:email,
        userage:age,
        country:usercountry,
        OfferSkills:offerSkillsByUse,
        LearnSkills:offerSkillsToLearn,
        additionalInterest:add_interest
       }

       const key=(Math.random()*10).toString(36)
       localStorage.setItem(key,JSON.stringify(userData))
       details.push(userData)

       document.getElementById("fullName").value=""
       document.getElementById("email").value =""
       document.getElementById("ageGroup").value=""
       document.getElementById("country").value=""
}

const offerSkills = () => {
  const element = document.querySelector(".Selected-Skills-offer");
  const offers = document.querySelectorAll('input[name="skills"]:checked');

  let offerSkillsTotal=[]

  element.innerHTML = "";
  let i=0;

  for (let item of offers) {
    const innerSpans = document.createElement("span");
    innerSpans.textContent = item.value;
    element.append(innerSpans);
    offerSkillsTotal[i]=item.value
    i++
  }
  return offerSkillsTotal;
};

const learnSkill=()=>{
  const element = document.querySelector(".Selected-Skills-Learn");
  const offers = document.querySelectorAll('input[name="learn"]:checked');

  let offerSkillsTotal=[]

  

  element.innerHTML = "";
  let i=0;
  
  for (let item of offers) {
    const innerSpans = document.createElement("span");
    innerSpans.textContent = item.value;
    element.append(innerSpans);
    offerSkillsTotal[i]=item.value
    i++
  }
  return offerSkillsTotal;
};


const additionalInterest=()=>{
  
  const interest=document.getElementById("additionalInterests").value.trim()
  return interest
}


//Scroll Portion
