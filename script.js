const ADMIN_PASS = "Jooahmed74";

const uiLabels = {
  en: {
    skillsTitle: "Skills",
    projectsTitle: "Projects",
    liveDemo: "Live Demo"
  },
  de: {
    skillsTitle: "Fähigkeiten",
    projectsTitle: "Projekte",
    liveDemo: "Live-Demo"
  },
  ar: {
    skillsTitle: "المهارات",
    projectsTitle: "المشاريع",
    liveDemo: "معاينة مباشرة"
  }
};

const defaultState = {
  lang: "en",
  content: {
    en: {
      heroTitle: "Youssef Ahmed",
      heroSubtitle: "Full-Stack Developer • Interactive 3D & Modern Web Systems",
      aboutText: "Building fast, scalable web applications with clean UI, motion, and cloud backends."
    },
    de: {
      heroTitle: "Youssef Ahmed",
      heroSubtitle: "Full-Stack-Entwickler • Interaktive 3D- & Moderne Websysteme",
      aboutText: "Entwicklung schneller, skalierbarer Webanwendungen mit klarem UI, Animationen und Cloud-Backends."
    },
    ar: {
      heroTitle: "يوسف أحمد",
      heroSubtitle: "مطور Full-Stack • أنظمة ويب حديثة وتجارب 3D تفاعلية",
      aboutText: "بناء تطبيقات ويب سريعة وقابلة للتوسع بواجهة عصرية وحركة مستمرة وربط سحابي."
    }
  },
  projects: [
    {
      id: "demo-1",
      title: "3D Motion Portfolio Engine",
      stack: "HTML, CSS, JS, Three.js, GSAP",
      desc: "Interactive 3D showcase with real-time state & multi-language support.",
      liveUrl: "#"
    }
  ],
  skills: [
    { id: "sk-1", name: "JavaScript" },
    { id: "sk-2", name: "React" },
    { id: "sk-3", name: "Next.js" },
    { id: "sk-4", name: "Three.js" },
    { id: "sk-5", name: "GSAP" },
    { id: "sk-6", name: "Firebase" }
  ]
};

let appState = structuredClone(defaultState);
let unsubProjects = null;
let unsubSkills = null;
let unsubContent = null;

function escapeHTML(str = "") {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

// --- 1. Three.js 3D Scene & GSAP Motion ---
function init3DScene() {
  const canvas = document.getElementById("bg-3d");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 6.5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const group = new THREE.Group();
  scene.add(group);

  const coreGeo = new THREE.TorusKnotGeometry(1.35, 0.38, 160, 28);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.7,
    roughness: 0.2
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  const wireGeo = new THREE.IcosahedronGeometry(2.35, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x818cf8,
    wireframe: true,
    transparent: true,
    opacity: 0.25
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  group.add(wireMesh);

  const particleCount = 450;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 16;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xe2e8f0,
    size: 0.045,
    transparent: true,
    opacity: 0.75
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  const keyLight = new THREE.PointLight(0xffffff, 2.2, 60);
  keyLight.position.set(6, 6, 6);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x38bdf8, 1.8, 60);
  rimLight.position.set(-6, -4, 4);
  scene.add(rimLight);

  scene.add(new THREE.AmbientLight(0x94a3b8, 0.7));

  let targetX = 0;
  let targetY = 0;

  window.addEventListener("mousemove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function renderLoop() {
    requestAnimationFrame(renderLoop);
    coreMesh.rotation.x += 0.005;
    coreMesh.rotation.y += 0.009;
    wireMesh.rotation.x -= 0.003;
    wireMesh.rotation.y += 0.004;
    particles.rotation.y += 0.0008;

    group.position.x += (targetX * 1.1 - group.position.x) * 0.045;
    group.position.y += (-targetY * 1.1 - group.position.y) * 0.045;

    renderer.render(scene, camera);
  }
  renderLoop();

  if (typeof gsap !== "undefined") {
    gsap.from(".gsap-hero", {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out"
    });
  }
}

// --- 2. Localization & UI Rendering ---
function applyLanguage(lang) {
  appState.lang = ["en", "de", "ar"].includes(lang) ? lang : "en";
  document.documentElement.lang = appState.lang;
  document.documentElement.dir = appState.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === appState.lang);
  });

  const c = appState.content[appState.lang] || appState.content.en;
  const labels = uiLabels[appState.lang] || uiLabels.en;

  const heroTitleEl = document.querySelector("[data-i18n='heroTitle']");
  const heroSubEl = document.querySelector("[data-i18n='heroSubtitle']");
  const aboutEl = document.querySelector("[data-i18n='aboutText']");
  const skillsTitleEl = document.querySelector("[data-i18n='skillsTitle']");
  const projectsTitleEl = document.querySelector("[data-i18n='projectsTitle']");

  if (heroTitleEl) heroTitleEl.textContent = c.heroTitle;
  if (heroSubEl) heroSubEl.textContent = c.heroSubtitle;
  if (aboutEl) aboutEl.textContent = c.aboutText;
  if (skillsTitleEl) skillsTitleEl.textContent = labels.skillsTitle;
  if (projectsTitleEl) projectsTitleEl.textContent = labels.projectsTitle;

  renderProjects();
}

function renderProjects() {
  const container = document.getElementById("projects-list");
  if (!container) return;

  const labels = uiLabels[appState.lang] || uiLabels.en;

  container.innerHTML = appState.projects.map((p) => `
    <article class="project-card">
      <h3>${escapeHTML(p.title)}</h3>
      ${p.stack ? `<span class="stack">${escapeHTML(p.stack)}</span>` : ""}
      ${p.desc ? `<p>${escapeHTML(p.desc)}</p>` : ""}
      ${p.liveUrl ? `<a href="${escapeHTML(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.liveDemo)}</a>` : ""}
    </article>
  `).join("");
}

function renderSkills() {
  const container = document.getElementById("skills-list");
  if (!container) return;

  container.innerHTML = appState.skills.map((s) => {
    const name = typeof s === "string" ? s : s.name;
    return `<span class="skill-pill">${escapeHTML(name)}</span>`;
  }).join("");
}

// --- 3. Firestore Sync & CRUD ---
function startFirestoreListeners() {
  if (!window.firebaseDB) return;
  const { db, collection, doc, onSnapshot, setDoc, addDoc, updateDoc, deleteDoc } = window.firebaseDB;

  if (unsubContent) unsubContent();
  if (unsubProjects) unsubProjects();
  if (unsubSkills) unsubSkills();

  unsubContent = onSnapshot(doc(db, "portfolio", "siteContent"), (snap) => {
    if (snap.exists()) {
      const data = snap.data();
      appState.content = {
        en: { ...defaultState.content.en, ...(data.en || {}) },
        de: { ...defaultState.content.de, ...(data.de || {}) },
        ar: { ...defaultState.content.ar, ...(data.ar || {}) }
      };
      applyLanguage(appState.lang);
      syncTextFormInputs();
    }
  });

  unsubProjects = onSnapshot(collection(db, "projects"), (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    appState.projects = list.length ? list : structuredClone(defaultState.projects);
    renderProjects();
    renderAdminLists();
  });

  unsubSkills = onSnapshot(collection(db, "skills"), (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    appState.skills = list.length ? list : structuredClone(defaultState.skills);
    renderSkills();
    renderAdminLists();
  });

  window.adminCRUD = {
    async saveSiteText(lang, heroTitle, heroSubtitle, aboutText) {
      await setDoc(
        doc(db, "portfolio", "siteContent"),
        { [lang]: { heroTitle, heroSubtitle, aboutText } },
        { merge: true }
      );
    },
    async addProject(project) {
      await addDoc(collection(db, "projects"), project);
    },
    async updateProject(id, project) {
      await updateDoc(doc(db, "projects", id), project);
    },
    async deleteProject(id) {
      await deleteDoc(doc(db, "projects", id));
    },
    async addSkill(name) {
      await addDoc(collection(db, "skills"), { name });
    },
    async deleteSkill(id) {
      await deleteDoc(doc(db, "skills", id));
    }
  };
}

// --- 4. Hidden Admin Gate & CRUD Controls ---
function syncTextFormInputs() {
  const langSelect = document.getElementById("admin-text-lang");
  if (!langSelect) return;
  const selectedLang = langSelect.value || "en";
  const c = appState.content[selectedLang] || appState.content.en;

  const titleInput = document.getElementById("admin-hero-title");
  const subInput = document.getElementById("admin-hero-subtitle");
  const aboutInput = document.getElementById("admin-about-text");

  if (titleInput) titleInput.value = c.heroTitle || "";
  if (subInput) subInput.value = c.heroSubtitle || "";
  if (aboutInput) aboutInput.value = c.aboutText || "";
}

function resetProjectForm() {
  document.getElementById("edit-project-id").value = "";
  document.getElementById("project-form-heading").textContent = "Add Project";
  document.getElementById("proj-title").value = "";
  document.getElementById("proj-stack").value = "";
  document.getElementById("proj-desc").value = "";
  document.getElementById("proj-url").value = "";
  document.getElementById("cancel-edit-project-btn").classList.add("hidden");
}

function startEditProject(projectId) {
  const proj = appState.projects.find((p) => p.id === projectId);
  if (!proj) return;

  document.getElementById("edit-project-id").value = proj.id;
  document.getElementById("project-form-heading").textContent = "Edit Project";
  document.getElementById("proj-title").value = proj.title || "";
  document.getElementById("proj-stack").value = proj.stack || "";
  document.getElementById("proj-desc").value = proj.desc || "";
  document.getElementById("proj-url").value = proj.liveUrl || "";
  document.getElementById("cancel-edit-project-btn").classList.remove("hidden");
}

function renderAdminLists() {
  const projBox = document.getElementById("admin-projects-manage");
  if (projBox) {
    projBox.innerHTML = appState.projects
      .filter((p) => p.id && !String(p.id).startsWith("demo-"))
      .map((p) => `
        <div class="admin-item">
          <span>${escapeHTML(p.title)}</span>
          <div class="row-actions">
            <button type="button" class="small-btn" data-edit-proj="${escapeHTML(p.id)}">Edit</button>
            <button type="button" class="small-btn danger" data-del-proj="${escapeHTML(p.id)}">Delete</button>
          </div>
        </div>
      `).join("");
  }

  const skillBox = document.getElementById("admin-skills-manage");
  if (skillBox) {
    skillBox.innerHTML = appState.skills
      .filter((s) => s.id && !String(s.id).startsWith("sk-"))
      .map((s) => `
        <div class="admin-item">
          <span>${escapeHTML(s.name)}</span>
          <button type="button" class="small-btn danger" data-del-skill="${escapeHTML(s.id)}">Delete</button>
        </div>
      `).join("");
  }
}

function initAdminUI() {
  const modal = document.getElementById("admin-modal");
  const panel = document.getElementById("admin-panel");
  const passInput = document.getElementById("admin-pass-input");
  const loginBtn = document.getElementById("admin-login-btn");
  const cancelBtn = document.getElementById("admin-cancel-btn");
  const closePanelBtn = document.getElementById("admin-close-btn");

  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal) modal.classList.remove("hidden");
      if (passInput) passInput.focus();
    }
  });

  if (cancelBtn && modal) {
    cancelBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
      if (passInput) passInput.value = "";
    });
  }

  if (loginBtn && passInput) {
    loginBtn.addEventListener("click", () => {
      if (passInput.value === ADMIN_PASS) {
        if (modal) modal.classList.add("hidden");
        if (panel) panel.classList.remove("hidden");
        passInput.value = "";
        syncTextFormInputs();
        renderAdminLists();
      } else {
        alert("Wrong password");
      }
    });
  }

  if (closePanelBtn && panel) {
    closePanelBtn.addEventListener("click", () => {
      panel.classList.add("hidden");
      resetProjectForm();
    });
  }

  const textLangSelect = document.getElementById("admin-text-lang");
  if (textLangSelect) {
    textLangSelect.addEventListener("change", syncTextFormInputs);
  }

  const saveTextBtn = document.getElementById("save-text-btn");
  if (saveTextBtn) {
    saveTextBtn.addEventListener("click", async () => {
      if (!window.adminCRUD) return;
      const lang = document.getElementById("admin-text-lang").value;
      const heroTitle = document.getElementById("admin-hero-title").value.trim();
      const heroSubtitle = document.getElementById("admin-hero-subtitle").value.trim();
      const aboutText = document.getElementById("admin-about-text").value.trim();
      await window.adminCRUD.saveSiteText(lang, heroTitle, heroSubtitle, aboutText);
      alert("Saved");
    });
  }

  const saveProjBtn = document.getElementById("save-project-btn");
  const cancelEditProjBtn = document.getElementById("cancel-edit-project-btn");
  if (cancelEditProjBtn) {
    cancelEditProjBtn.addEventListener("click", resetProjectForm);
  }

  if (saveProjBtn) {
    saveProjBtn.addEventListener("click", async () => {
      if (!window.adminCRUD) return;
      const id = document.getElementById("edit-project-id").value.trim();
      const title = document.getElementById("proj-title").value.trim();
      const stack = document.getElementById("proj-stack").value.trim();
      const desc = document.getElementById("proj-desc").value.trim();
      const liveUrl = document.getElementById("proj-url").value.trim();

      if (!title) return;
      const payload = { title, stack, desc, liveUrl };

      if (id) {
        await window.adminCRUD.updateProject(id, payload);
      } else {
        await window.adminCRUD.addProject(payload);
      }
      resetProjectForm();
    });
  }

  const addSkillBtn = document.getElementById("add-skill-btn");
  const skillInput = document.getElementById("skill-input");
  if (addSkillBtn && skillInput) {
    addSkillBtn.addEventListener("click", async () => {
      if (!window.adminCRUD) return;
      const name = skillInput.value.trim();
      if (!name) return;
      await window.adminCRUD.addSkill(name);
      skillInput.value = "";
    });
  }

  document.addEventListener("click", async (e) => {
    const editId = e.target.dataset.editProj;
    const delProjId = e.target.dataset.delProj;
    const delSkillId = e.target.dataset.delSkill;

    if (editId) {
      startEditProject(editId);
    } else if (delProjId && window.adminCRUD) {
      await window.adminCRUD.deleteProject(delProjId);
    } else if (delSkillId && window.adminCRUD) {
      await window.adminCRUD.deleteSkill(delSkillId);
    }
  });
}

// --- Boot ---
document.addEventListener("DOMContentLoaded", () => {
  init3DScene();
  initAdminUI();
  applyLanguage(appState.lang);
  renderProjects();
  renderSkills();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  if (window.firebaseDB) startFirestoreListeners();
  window.addEventListener("firebase-ready", startFirestoreListeners);
});