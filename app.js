const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const body = document.body;
const dialog = $("dialog");
const face = $(".face");
const shortcuts = $("#shortcuts");
let notification;

function notify(message) {
  $("output").textContent = message;
  clearTimeout(notification);
  notification = setTimeout(() => $("output").textContent = "", 2400);
}

function setMenu(open) {
  shortcuts.hidden = !open;
  face.setAttribute("aria-expanded", open);
  face.setAttribute("aria-label", open ? "Hide portfolio shortcuts" : "Show portfolio shortcuts");
}

function show(view) {
  setMenu(false);
  body.dataset.view = view;
  for (const section of all("section")) {
    section.inert = section.id !== view;
    if (!section.inert) section.scrollTop = 0;
  }
  $(".back").inert = view === "home";
  for (const button of all("nav [data-go]")) {
    if (button.dataset.go === view) button.setAttribute("aria-current","page");
    else button.removeAttribute("aria-current");
  }
}

for (const button of all("[data-go]")) {
  button.onclick = () => {
    const view = button.dataset.go;
    show(view === body.dataset.view ? "home" : view);
    if (button.closest("#shortcuts") || button.matches(".back"))
      $('nav [data-go="' + body.dataset.view + '"]').focus({preventScroll:true});
  };
}
show("home");
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || dialog.open) return;
  if (!shortcuts.hidden) {
    face.focus();
    setMenu(false);
  } else {
    show("home");
    $(".brand").focus();
  }
});

const touch = matchMedia("(hover:none)");
function hint() {
  $(".hint span").textContent = touch.matches ? "tap me" : "hover me";
}
touch.addEventListener("change",hint);
hint();
face.onpointerenter = event => {
  if (event.pointerType === "mouse") setMenu(true);
};
face.onclick = event => setMenu(event.pointerType === "mouse" || shortcuts.hidden);
$(".hero").onpointerleave = event => {
  if (event.pointerType === "mouse" && !shortcuts.contains(document.activeElement)) setMenu(false);
};
document.addEventListener("pointerdown",event => {
  if (!event.target.closest(".hero")) setMenu(false);
});
document.addEventListener("focusin",event => {
  if (!event.target.closest(".hero")) setMenu(false);
});
document.addEventListener("pointermove",event => {
  if (event.pointerType !== "mouse") return;
  const offset = event.clientX / innerWidth - .5;
  $(".figure").style.setProperty("--x", offset * 2 + "%");
  $(".figure").style.setProperty("--tilt", offset * 4 + "deg");
});

$(".sky").onclick = $(".theme").onclick = () => {
  const day = body.classList.toggle("day");
  for (const button of all(".sky,.theme"))
    button.setAttribute("aria-label", day ? "Sunset, switch to night mode" : "Sunrise, switch to day mode");
  $(".theme use").setAttribute("href", day ? "#moon" : "#sun");
};

for (const [selector,count] of [[".stars",90],[".reflections",36]]) {
  const container = $(selector);
  for (let i=0; i<count; i++) {
    const dot = document.createElement("i");
    const star = selector === ".stars";
    if (star && i < 9) dot.className = "bright";
    const size = dot.className ? 3 : Math.random()*1.6 + .6;
    Object.assign(dot.style,{
      width:(star ? size : 5 + Math.random()*12)+"px", height:size+"px",left:Math.random()*100+"%",
      top:(star ? Math.random()*51 : 80 + Math.random()*18) + "%",
      animationDelay:-Math.random()*10+"s", animationDuration:3 + Math.random()*5+"s"
    });
    container.append(dot);
  }
}

for (const anchor of all("[data-link]")) {
  const key = anchor.dataset.link;
  if (!links[key]) {
    anchor.classList.add("placeholder");
    anchor.setAttribute("aria-disabled","true");
    const soon = document.createElement("small");
    soon.textContent = "Coming soon";
    anchor.append(soon);
    continue;
  }
  anchor.href = (key === "email" ? "mailto:" : "") + links[key];
  if (links[key].startsWith("https:")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }
}
$(".phone").href = "tel:" + links.phone.replace(/\s/g,"");
$(".phone span").textContent = links.phone;
const [username,domain] = links.email.split("@");
all(".copy").forEach((button,i) => {
  button.querySelector("span").textContent = i ? "@"+domain : username;
  button.setAttribute("aria-label","Copy "+links.email);
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      notify("Email copied");
    } catch {
      window.prompt("Copy my email address",links.email);
    }
  };
});

const timeline = $(".timeline");
// Show the full list first when there isn't room for an expanded entry.
if (timeline.scrollHeight > timeline.clientHeight) {
  timeline.querySelector("details").open = false;
}
for (const entry of timeline.querySelectorAll("details")) {
  entry.addEventListener("toggle", () => {
    if (entry.open) timeline.scrollTop = entry.offsetTop;
  });
}

const projectTypes = all(".project-switch button");
for (const type of projectTypes) {
  type.onclick = () => {
    for (const option of projectTypes) {
      const active = option === type;
      option.setAttribute("aria-pressed", active);
      document.getElementById(option.getAttribute("aria-controls")).hidden = !active;
    }
  };
}

const details = {
  vodafone: {
    title:"My Vodafone Shop",label:"TCS · Aug 2025 – Present",link:"resume",
    items:[
      ["Java Developer","I adapted Vodafone’s shopping services for TPG and iiNet. I kept the shared Java 21 logic in one place and used MapStruct to translate each brand’s data for external systems."],
      ["Configuration without downtime","I moved service settings into AWS Systems Manager Parameter Store so we could update them across environments without interrupting active services."]
    ]
  },
  onesq: {
    title:"OneSQ",label:"TCS · Jan 2023 – Present",link:"resume",
    items:[
      ["Module Lead · Service Qualification","I led the design and delivery of a service that checks which network services are available at a customer’s address. Using geocoding to validate addresses reduced escalations by 40%."],
      ["Performance and reliability","Moving from SOAP to REST improved performance by 35%. I added circuit breakers and monitoring to help maintain 99.9% uptime in production."]
    ]
  },
  payments: {
    title:"Payment Service Module",label:"TCS · Dec 2021 – Dec 2022",link:"resume",
    items:[
      ["Java Developer","I migrated payment applications from on-premises servers to AWS and built Spring Boot prototypes to test new features."],
      ["Automated file transfers","I used shell scripts and managed file transfers to move payment files from EC2 to S3, replacing manual steps for the team."]
    ]
  },
  telemetry: {
    title:"F1 Telemetry",label:"Java 21 · Netty · PostgreSQL",
    items:[
      ["","My race dashboard decodes 60 telemetry packets per second from the F1 game and tracks each lap as it happens."],
      ["","A queue separates packet intake from database writes. Batching those writes cut database I/O by 83% while preserving the full lap."]
    ]
  },
  commerce: {
    title:"E-Commerce",label:"Java 17 · Spring Boot · Resilience4j",
    items:[
      ["","I split a shopping platform into independent product, order and inventory services. Spring Cloud Gateway routes requests and checks access tokens."],
      ["","Circuit breakers, retries and rate limits keep a slow or unavailable service from taking down the rest of the platform."]
    ]
  },
  springAI: {
    title:"Spring AI & RAG",label:"Spring AI · Java · Vector search",
    items:[
      ["","I built a Java application that searches a vector database for relevant documents before an AI model answers a question."],
      ["","The model can call Java methods to retrieve live data. It returns typed objects that the front end can use directly."]
    ]
  }
};
for (const button of all("[data-detail]")) {
  button.onclick = () => {
    const key = button.dataset.detail;
    const detail = details[key];
    $("dialog small").textContent = detail.label;
    $("#detail-title").textContent = detail.title;
    $(".description").replaceChildren(...detail.items.map(([title,copy]) => {
      const paragraph = document.createElement("p");
      if (title) {
        const heading = document.createElement("strong");
        heading.textContent = title;
        paragraph.append(heading);
      }
      paragraph.append(copy);
      return paragraph;
    }));
    const destination = detail.link ?? key;
    $(".visit").href = links[destination];
    $(".visit").target = "_blank";
    $(".visit").rel = "noopener noreferrer";
    $(".visit span").textContent = destination === "resume" ? "View résumé" : "View on GitHub";
    dialog.showModal();
    dialog.scrollTop = 0;
  };
}
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
};
