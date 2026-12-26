document.addEventListener("DOMContentLoaded",()=>{
    let details=[]
    const error=document.querySelector(".already-exists")
    restoringFromLocalStorage(details)
    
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

       storingSucessfulUserDetails(fullname,email,age,usercountry,details);
    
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
            error.innerHTML="User already Exists"
            error.style.color="Red"
            found=true;

            break;
          }
    }
    return found
} 

const storingSucessfulUserDetails=(fullname,email,age,usercountry,details)=>{

  const userData={
        id:"user_"+Date.now().toString(36)+(Math.random()*90000000).toString(36),
        name:fullname,
        Email:email,
        userage:age,
        country:usercountry
       }

       const key=(Math.random()*10).toString(36)
       localStorage.setItem(key,JSON.stringify(userData))
       details.push(userData)

       document.getElementById("fullName").value=""
       document.getElementById("email").value =""
       document.getElementById("ageGroup").value=""
       document.getElementById("country").value=""
}