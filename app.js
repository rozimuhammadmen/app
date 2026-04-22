const btn = document.querySelector(".btn");

btn.onclick = function () {
  const ism = document.getElementById("ism");
  const telefon = document.getElementById("telefon");
  const email = document.getElementById("email");
  const parol = document.getElementById("parol");
  const rostan = document.getElementById("rostan");

  if (ism) {
    if (
      !ism.value ||
      !telefon.value ||
      !email.value ||
      !parol.value ||
      !rostan.value
    ) {
      alert("hamma joyni toldir 😒");
      return;
    }

    if (parol.value !== rostan.value) {
      alert("parol mos emas ❌");
      return;
    }

    const user = {
      name: ism.value,
      phone: telefon.value,
      email: email.value,
      password: parol.value,
    };

    localStorage.setItem("user", JSON.stringify(user));

    document.body.innerHTML = `
      <div style="
        height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        flex-direction:column;
        background:linear-gradient(135deg,#667eea,#764ba2);
        color:white;
        font-family:sans-serif;
      ">
        <h1>🎉 RO‘YXATDAN O‘TDING!</h1>
        <p>Ism: ${user.name}</p>
        <p>Email: ${user.email}</p>
        <p>Telefon: ${user.phone}</p>
        <br>
        <button onclick="location.href='index.html'" style="
          padding:10px 20px;
          border:none;
          border-radius:10px;
          background:white;
          cursor:pointer;
        ">Login ga o'tish</button>
      </div>
    `;
  }

  const inputemail = document.getElementById("inputemail");
  const inputpassword = document.getElementById("inputpassword");

  if (inputemail) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("oldin register qil 😑");
      return;
    }

    if (
      inputemail.value === user.email &&
      inputpassword.value === user.password
    ) {
      document.body.innerHTML = `
        <div style="
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          flex-direction:column;
          background:linear-gradient(135deg,#00c6ff,#0072ff);
          color:white;
          font-family:sans-serif;
        ">
          <h1>🚀 XUSH KELIBSAN!</h1>
          <h2>${user.name}</h2>
          <p>${user.email}</p>
          <p>${user.phone}</p>
          <br>
          <button onclick="localStorage.clear(); location.reload();" style="
            padding:10px 20px;
            border:none;
            border-radius:10px;
            background:white;
            cursor:pointer;
          ">Logout</button>
        </div>
      `;
    } else {
      alert("login yoki parol xato ❌");
    }
  }
};
