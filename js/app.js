(() => {
  const card = document.getElementById("authCard");
  const modeButtons = [...document.querySelectorAll(".mode-button")];
  const screens = [...document.querySelectorAll(".screen")];
  const artTitle = document.getElementById("artTitle");
  const artSubtitle = document.getElementById("artSubtitle");
  const artImage = document.getElementById("artImage");
  const toast = document.getElementById("toast");
  let toastTimer;
  let otpSeconds = 120;
  let otpTimer;

  const artByScreen = {
    login: ["Welcome Back!", "Your journey continues here.", "login"],
    register: ["Get Started With Us", "Create your account and start your journey.", "register"],
    otp: ["One More Step", "Verify your identity to keep your account secure.", "otp"],
    forgot: ["Forgot Your Password?", "Don't worry, we'll help you recover your account.", "forgot"],
    reset: ["Secure Your Account", "Create a strong password to protect your account.", "reset"]
  };

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function showScreen(name) {
    screens.forEach(screen => screen.classList.toggle("active", screen.dataset.screen === name));
    const [title, subtitle, image] = artByScreen[name];
    artTitle.textContent = title;
    artSubtitle.textContent = subtitle;
    artImage.src = `assets/${card.dataset.mode}-${image}.svg`;
    artImage.alt = `${title} illustration`;
    if (name === "otp") startOtpCountdown();
  }

  function setMode(mode) {
    card.dataset.mode = mode;
    modeButtons.forEach(button => button.classList.toggle("active", button.dataset.mode === mode));
    const active = document.querySelector(".screen.active");
    showScreen(active ? active.dataset.screen : "login");
  }

  modeButtons.forEach(button => button.addEventListener("click", () => setMode(button.dataset.mode)));
  document.addEventListener("click", event => {
    const nav = event.target.closest("[data-go]");
    if (nav) showScreen(nav.dataset.go);
    const eye = event.target.closest("[data-toggle-password]");
    if (eye) {
      const input = document.getElementById(eye.dataset.togglePassword);
      input.type = input.type === "password" ? "text" : "password";
      eye.setAttribute("aria-label", input.type === "password" ? "Show password" : "Hide password");
    }
    const social = event.target.closest("[data-social]");
    if (social) notify(`${social.dataset.social} sign-in is a UI demo; provider authentication is not connected.`);
  });

  function setError(id, message) { document.getElementById(id).textContent = message; }
  function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }

  document.getElementById("loginForm").addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    if (!validEmail(email)) return setError("loginError", "Enter a valid email address.");
    if (!password) return setError("loginError", "Enter your password.");
    setError("loginError", "");
    notify("Demo sign-in submitted. Connect a backend to authenticate.");
  });

  document.getElementById("registerForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("registerConfirm").value;
    if (!name) return setError("registerError", "Enter your full name.");
    if (!validEmail(email)) return setError("registerError", "Enter a valid email address.");
    if (!passwordRules(password).every(Boolean)) return setError("registerError", "Password does not meet all requirements.");
    if (password !== confirm) return setError("registerError", "Passwords do not match.");
    if (!document.getElementById("termsCheck").checked) return setError("registerError", "Please accept the Terms & Conditions.");
    setError("registerError", "");
    showScreen("otp");
    notify("Demo account created. Enter any 6 digits to continue.");
  });

  const otpInputs = [...document.querySelectorAll(".otp-inputs input")];
  otpInputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(-1);
      if (input.value && index < otpInputs.length - 1) otpInputs[index + 1].focus();
    });
    input.addEventListener("keydown", event => {
      if (event.key === "Backspace" && !input.value && index > 0) otpInputs[index - 1].focus();
      if (event.key === "ArrowLeft" && index > 0) otpInputs[index - 1].focus();
      if (event.key === "ArrowRight" && index < otpInputs.length - 1) otpInputs[index + 1].focus();
    });
    input.addEventListener("paste", event => {
      const pasted = (event.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
      if (!pasted) return;
      event.preventDefault();
      pasted.split("").forEach((digit, i) => { if (otpInputs[i]) otpInputs[i].value = digit; });
      otpInputs[Math.min(pasted.length, 5)].focus();
    });
  });

  document.getElementById("otpForm").addEventListener("submit", event => {
    event.preventDefault();
    const code = otpInputs.map(input => input.value).join("");
    if (code.length !== 6) return setError("otpError", "Enter all 6 digits.");
    setError("otpError", "");
    clearInterval(otpTimer);
    showScreen("login");
    notify("Account verified in demo mode. You can now sign in.");
  });

  function startOtpCountdown() {
    clearInterval(otpTimer);
    otpSeconds = 120;
    const output = document.getElementById("otpTimer");
    const tick = () => {
      const min = String(Math.floor(otpSeconds / 60)).padStart(2, "0");
      const sec = String(otpSeconds % 60).padStart(2, "0");
      output.textContent = `${min}:${sec}`;
      if (otpSeconds > 0) otpSeconds--;
      else clearInterval(otpTimer);
    };
    tick();
    otpTimer = setInterval(tick, 1000);
  }
  document.getElementById("resendOtp").addEventListener("click", () => {
    startOtpCountdown();
    notify("A demo verification code has been resent.");
  });

  document.getElementById("forgotForm").addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("forgotEmail").value.trim();
    if (!validEmail(email)) return setError("forgotError", "Enter a valid email address.");
    setError("forgotError", "");
    showScreen("reset");
    notify("Password reset link sent in demo mode.");
  });

  function passwordRules(password) {
    return [
      password.length >= 8,
      /[A-Z]/.test(password),
      /[a-z]/.test(password),
      /\d/.test(password),
      /[^A-Za-z0-9]/.test(password)
    ];
  }
  const newPassword = document.getElementById("newPassword");
  newPassword.addEventListener("input", () => {
    const rules = passwordRules(newPassword.value);
    document.querySelectorAll(".requirements li").forEach((item, index) => item.classList.toggle("valid", rules[index]));
    const score = rules.filter(Boolean).length;
    document.getElementById("strengthBar").style.width = `${score * 20}%`;
    document.getElementById("strengthLabel").textContent = !newPassword.value ? "Enter password" : ["Very weak","Weak","Fair","Good","Strong","Strong"][score];
  });

  document.getElementById("resetForm").addEventListener("submit", event => {
    event.preventDefault();
    const password = newPassword.value;
    const confirm = document.getElementById("confirmNewPassword").value;
    if (!passwordRules(password).every(Boolean)) return setError("resetError", "Meet all password requirements.");
    if (password !== confirm) return setError("resetError", "Passwords do not match.");
    setError("resetError", "");
    document.getElementById("resetForm").reset();
    newPassword.dispatchEvent(new Event("input"));
    showScreen("login");
    notify("Password reset completed in demo mode.");
  });

  showScreen("login");
})();