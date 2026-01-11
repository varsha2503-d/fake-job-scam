function detectScam() {

    let email = document.getElementById("email").value;
    let salary = document.getElementById("salary").value;
    let fee = document.getElementById("fee").value;
    let experience = document.getElementById("experience").value;
    let interview = document.getElementById("interview").value;
    let message = document.getElementById("message").value.toLowerCase();
    let result = document.getElementById("result");
  
    let risk = 0;
  
    let redFlags = [
      "pay fee",
      "registration fee",
      "urgent hiring",
      "limited slots",
      "whatsapp",
      "no interview",
      "easy money",
      "work from home",
      "guaranteed job"
    ];
  
    for (let word of redFlags) {
      if (message.includes(word)) {
        risk += 2;
      }
    }
  
    if (message.length < 50) risk += 1;
    if (fee === "yes") risk += 3;
    if (salary > 50000 && experience === "fresher") risk += 2;
    if (email.includes("gmail.com") || email.includes("yahoo.com")) risk += 1;
    if (interview === "chat") risk += 3;
  
    if (risk >= 6) {
      result.innerHTML = "🔴 Fake Job Scam (High Risk)";
      result.style.color = "red";
    } 
    else if (risk >= 3) {
      result.innerHTML = "🟡 Suspicious Job Offer";
      result.style.color = "orange";
    } 
    else {
      result.innerHTML = "🟢 Job Offer Looks Safe";
      result.style.color = "green";
    }
  }
  