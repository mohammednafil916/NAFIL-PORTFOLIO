function sendMail(){
  var params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  const serviceID = "service_1s8qmhw";
  const templateId = "template_6eu3bxr";


  emailjs
    .send(serviceID, templateId, params)
    .then((res) => {
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";
      console.log(res);
      alert("Your Message Sent Successfully");
    })
    .catch((err) => console(err));
    
}


