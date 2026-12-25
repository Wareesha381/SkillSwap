document.addEventListener("DOMContentLoaded",()=>{
    let details=[]
    for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    try {
      const item = JSON.parse(localStorage.getItem(key));
        details.push(item);
    } catch (err) {
        console.warn(err);
        
    }
  }
  console.log(details)
    document.querySelector(".primary-button").addEventListener("click",(e)=>{
             e.preventDefault(); 

           
       const fullname= document.getElementById("fullName").value
       const email= document.getElementById("email").value
       const age=document.getElementById("ageGroup").value
       const usercountry=document.getElementById("country").value
        if (fullname === "" || email === "" || age === "" || usercountry === "") {
      alert("Please fill in all fields.");
      return;
    }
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
       console.log(details)

       document.getElementById("fullName").value=""
       document.getElementById("email").value =""
       document.getElementById("ageGroup").value=""
       document.getElementById("country").value=""
    
    });

})