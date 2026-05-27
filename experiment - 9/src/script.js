document.addEventListener("DOMContentLoaded", function () {

  // =========================
  // JOIN NOW MODAL
  // =========================

  const joinBtn = document.getElementById("joinBtn");
  const joinModal = document.getElementById("joinModal");
  const closeJoin = document.getElementById("closeJoin");

  if (joinBtn) {

    joinBtn.addEventListener("click", function () {

      joinModal.classList.remove("hidden");
      joinModal.classList.add("flex");

    });

  }

  if (closeJoin) {

    closeJoin.addEventListener("click", function () {

      joinModal.classList.add("hidden");
      joinModal.classList.remove("flex");

    });

  }

  // =========================
  // JOIN FORM
  // =========================

  const joinForm = document.getElementById("joinForm");

  if (joinForm) {

    joinForm.addEventListener("submit", function (e) {

      e.preventDefault();

      alert("Registration Successful 💪");

      joinForm.reset();

      joinModal.classList.add("hidden");
      joinModal.classList.remove("flex");

    });

  }

  // =========================
  // PAYMENT MODAL
  // =========================

  const paymentModal = document.getElementById("paymentModal");
  const selectedPlan = document.getElementById("selectedPlan");

  window.openPayment = function (plan) {

    selectedPlan.innerHTML = `
      <span class="text-orange-500 font-bold text-xl">
        ${plan}
      </span>
    `;

    paymentModal.classList.remove("hidden");
    paymentModal.classList.add("flex");

  };

  window.closePayment = function () {

    paymentModal.classList.add("hidden");
    paymentModal.classList.remove("flex");

  };

  // =========================
  // PAYMENT FORM
  // =========================

  const paymentForm = document.getElementById("paymentForm");

  if (paymentForm) {

    paymentForm.addEventListener("submit", function (e) {

      e.preventDefault();

      alert("Payment Successful 🎉");

      paymentForm.reset();

      paymentModal.classList.add("hidden");
      paymentModal.classList.remove("flex");

    });

  }

  // =========================
  // OPEN MODAL
  // =========================

  window.openModal = function (id) {

    const modal = document.getElementById(id);

    modal.classList.remove("hidden");
    modal.classList.add("flex");

  };

  // =========================
  // CLOSE MODAL
  // =========================

  window.closeModal = function (id) {

    const modal = document.getElementById(id);

    modal.classList.add("hidden");
    modal.classList.remove("flex");

  };

  // =========================
  // CLOSE OUTSIDE
  // =========================

  window.addEventListener("click", function (e) {

    const modals = document.querySelectorAll(".modal");

    modals.forEach(function (modal) {

      if (e.target === modal) {

        modal.classList.add("hidden");
        modal.classList.remove("flex");

      }

    });

    if (e.target === joinModal) {

      joinModal.classList.add("hidden");
      joinModal.classList.remove("flex");

    }

    if (e.target === paymentModal) {

      paymentModal.classList.add("hidden");
      paymentModal.classList.remove("flex");

    }

  });

});