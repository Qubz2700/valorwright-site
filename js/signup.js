/* MailerLite form k6aCtx (account 2830136). A successful join opens /thanks/. */
(function () {
  var forms = document.querySelectorAll("form.signup-form");

  Array.prototype.forEach.call(forms, function (form) {
    var button = form.querySelector("button[type='submit']");
    var status = form.querySelector(".signup-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      button.disabled = true;
      status.textContent = "Joining the list…";

      fetch(form.action, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new URLSearchParams(new FormData(form)),
        signal: AbortSignal.timeout(15000)
      }).then(function (response) {
        return response.json().then(function (data) {
          return data;
        }, function () {
          throw new Error("bad response");
        });
      }).then(function (data) {
        if (data && data.success) {
          window.location.assign("/thanks/");
          return;
        }
        button.disabled = false;
        status.textContent = errorText(data);
      }).catch(function () {
        button.disabled = false;
        status.textContent = "Something went wrong. Please try again.";
      });
    });
  });

  function errorText(data) {
    var fields = data && data.errors && data.errors.fields;
    if (fields && fields.email && fields.email.length) {
      return "Enter a valid email address.";
    }
    return "That email could not be added. Check it and try again.";
  }
})();
