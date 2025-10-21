
// ==========================================================
// 🔹 مشروع متجر تطبيقات الذكاء الاصطناعي
// نسخة موحدة تعمل مع الجدول + التفاصيل ✅
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {

  // ======================================================
  // 📄 صفحة addApp.html : التحقق من الإدخال + حفظ البيانات
  // ======================================================
  const form = document.getElementById("addAppForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const appName = document.getElementById("appName").value.trim();
      const company = document.getElementById("companyName").value.trim();
      const url = document.getElementById("appURL").value.trim();
      const isFree = document.querySelector("input[name='isFree']:checked");
      const field = document.getElementById("field").value;
      const desc = document.getElementById("description").value.trim();

      if (!appName || !company || !url || !isFree || !field || !desc) {
        alert("⚠️ يرجى تعبئة جميع الحقول قبل الإرسال.");
        return;
      }

      const appNameRegex = /^[A-Za-z]+$/;
      if (!appNameRegex.test(appName)) {
        alert("❌ اسم التطبيق يجب أن يحتوي على أحرف إنجليزية فقط بدون فراغات.");
        return;
      }

      const companyRegex = /^[A-Za-z ]+$/;
      if (!companyRegex.test(company)) {
        alert("❌ اسم الشركة يجب أن يحتوي على أحرف إنجليزية فقط.");
        return;
      }

      try {
        new URL(url);
      } catch {
        alert("❌ الرجاء إدخال رابط صحيح (URL).");
        return;
      }

      const newApp = { appName, company, url, isFree: isFree.value, field, desc };
      const existingApps = JSON.parse(localStorage.getItem("appsData")) || [];
      existingApps.push(newApp);
      localStorage.setItem("appsData", JSON.stringify(existingApps));

      alert("✅ تم إضافة التطبيق بنجاح! سيتم تحويلك إلى صفحة التطبيقات.");
      window.location.href = "apps.html";
    });
  }

  // ======================================================
  // 📄 صفحة apps.html : عرض التطبيقات + التفاصيل القديمة
  // ======================================================
  const appsTable = document.querySelector("table");
  const detailsDiv = document.getElementById("details");

  if (appsTable) {
    const storedApps = JSON.parse(localStorage.getItem("appsData")) || [];

    if (storedApps.length > 0) {
      storedApps.forEach((app) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${app.appName}</td>
          <td>${app.company}</td>
          <td>${app.field}</td>
          <td>${app.isFree}</td>
          <td><input type="checkbox" class="app-check" data-app="${app.appName.toLowerCase()}"></td>
        `;
        appsTable.appendChild(row);
      });
    }

    const apps = {
      chatgpt: {
        desc: "مساعد ذكي لتوليد النصوص والمحادثة.",
        img: "resources/gptlogo.jpg",
        media: '<audio controls><source src="resources/chatgpt.mp3" type="audio/mpeg"></audio>'
      },
      midjourney: {
        desc: "منصة لتوليد الصور باستخدام الذكاء الاصطناعي.",
        img: "resources/midlogo.jpg",
        media: '<video controls width="300"><source src="resources/midjourney.mp4" type="video/mp4"></video>'
      },
      runway: {
        desc: "أداة لتحرير الفيديو بالذكاء الاصطناعي.",
        img: "resources/runway-ml-logo.jpg",
        media: '<video controls width="300"><source src="resources/runway.mp4" type="video/mp4"></video>'
      },
      soundful: {
        desc: "مولد موسيقى احترافي بالذكاء الاصطناعي.",
        img: "resources/soundful_black_Logo.jpg",
        media: '<audio controls><source src="resources/soundful.mp3" type="audio/mpeg"></audio>'
      },
      canva: {
        desc: "منصة تصميم شاملة تحتوي على أدوات ذكاء اصطناعي.",
        img: "resources/canvalogo.jpg",
        media: '<video controls width="300"><source src="resources/canva.mp4" type="video/mp4"></video>'
      }
    };

    document.addEventListener("change", function (e) {
      if (e.target.classList.contains("app-check")) {
        const appKey = e.target.dataset.app;
        if (e.target.checked) {
          const info = apps[appKey];
          if (!info) return;

          const box = document.createElement("div");
          box.classList.add("details-box");
          box.id = "box-" + appKey;
          box.innerHTML = `
            <h3>${appKey.toUpperCase()}</h3>
            <p>${info.desc}</p>
            <img src="${info.img}" alt="${appKey}" width="120"><br>
            ${info.media}
          `;
          detailsDiv.appendChild(box);
        } else {
          const removeBox = document.getElementById("box-" + appKey);
          if (removeBox) removeBox.remove();
        }
      }
    });
  }
});
