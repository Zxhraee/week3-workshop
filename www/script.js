$(document).ready(function () {
    console.log("Page Ready");
  
    $("#loginForm").submit(function (e) {
      e.preventDefault(); 
  
      // Retrieve Form Data
      var formData = {
        email: $("input[name='email']").val(),
        password: $("input[name='password']").val()
      };
  
      // Send server POST request
      $.post("/login", formData, function (data) {
        if (data.valid) {
          window.location.href = "/account";
        } else {
          $("#errormsg").removeClass("hidemessage").addClass("showmessage");
        }
  
        // Clear User Input
        $("input[name='email']").val("");
        $("input[name='password']").val("");
      }).fail(function () {
        alert("Server error. Try again later.");
      });
    });
  });
  