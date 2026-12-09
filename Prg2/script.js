$(function () {
  var rules = {
    name: function (v) {
      if (!v) return "Enter your full name.";
      if (!/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(v)) return "Use letters only (2–60 characters).";
    },
    usn: function (v) {
      if (!v) return "Enter your USN.";
      if (!/^[1-9][A-Z]{2}\d{2}[A-Z]{2}\d{3}$/i.test(v)) return "Format looks like 1RV23CS001.";
    },
    department: function (v) { if (!v) return "Select a department."; },
    section:    function (v) { if (!v) return "Select a section."; },
    email: function (v) {
      if (!v) return "Enter your email ID.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address.";
    },
    phone: function (v) {
      if (!v) return "Enter your phone number.";
      if (!/^[6-9]\d{9}$/.test(v)) return "Enter a 10-digit number starting with 6–9.";
    }
  };

  function check($el) {
    var id = $el.attr("name");
    var msg = rules[id]($.trim($el.val()));
    var $f = $el.closest(".field");
    $f.toggleClass("invalid", !!msg);
    $f.find(".err").text(msg || "");
    return !msg;
  }

  $("#usn").on("input", function () { this.value = this.value.toUpperCase(); });
  $("#phone").on("input", function () { this.value = this.value.replace(/\D/g, ""); });
  $("#regForm").find("input,select").on("blur change", function () { check($(this)); });

  $("#regForm").on("submit", function (e) {
    e.preventDefault();
    $("#serverMsg").hide();

    var ok = true;
    $(this).find("input,select").each(function () { if (!check($(this))) ok = false; });
    if (!ok) { $(".invalid input, .invalid select").first().focus(); return; }

    var $btn = $("#submitBtn").prop("disabled", true).text("Submitting…");

    $.ajax({
      url: "submit.php",
      method: "POST",
      data: $(this).serialize(),
      dataType: "json"
    }).done(function (res) {
      if (res.success) {
        var d = res.data;
        $("#rName").text(d.name);
        $("#rRef").text(d.ref);
        $("#rTime").text(d.time);
        $("#rUsn").text(d.usn);
        $("#rDept").text(d.department);
        $("#rSec").text(d.section);
        $("#rEmail").text(d.email);
        $("#rPhone").text(d.phone);
        $("#formPanel").hide();
        $("#resultPanel").show();
        window.scrollTo(0, 0);
      } else {
        if (res.errors) {
          $.each(res.errors, function (k, m) {
            var $f = $("[name='" + k + "']").closest(".field");
            $f.addClass("invalid").find(".err").text(m);
          });
        }
        $("#serverMsg").text(res.message || "Check the highlighted fields.").show();
      }
    }).fail(function () {
      $("#serverMsg").text("Could not reach the server. Try again in a moment.").show();
    }).always(function () {
      $btn.prop("disabled", false).text("Register");
    });
  });

  $("#printBtn").on("click", function () { window.print(); });

  $("#newBtn").on("click", function () {
    $("#regForm")[0].reset();
    $(".field").removeClass("invalid").find(".err").text("");
    $("#resultPanel").hide();
    $("#formPanel").show();
  });
});
