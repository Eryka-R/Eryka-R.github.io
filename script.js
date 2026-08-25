const timelineItems = {
  secundaria: {
    type: "Formación",
    title: "Educación Secundaria",
    date: "Colegio Villa Cruz · 2014 - 2018",
    text: "Etapa previa al bachillerato, donde fui asentando la base académica general.",
    tags: ["Secundaria", "Colegio Villa Cruz", "Base académica"]
  },
  bachillerato: {
    type: "Formación",
    title: "Bachillerato de Ciencias",
    date: "IES Miguel Servet · 2018 - 2020",
    text: "Bachillerato de ciencias, el paso que me llevó a estudiar Ingeniería Informática.",
    tags: ["Ciencias", "IES Miguel Servet", "Formación preuniversitaria"]
  },
  grado: {
    type: "Formación",
    title: "Grado en Ingeniería Informática",
    date: "Universidad de Zaragoza · 2020 - 2024",
    text: "Aquí construí mi base en programación, bases de datos y desarrollo de software. Después fui orientándome cada vez más hacia aprendizaje automático y visión por computador.",
    tags: ["Ingeniería informática", "Programación", "Bases de datos"]
  },
  master: {
    type: "Formación",
    title: "Máster en Robótica, Gráficos y Visión por Computador",
    date: "Universidad de Zaragoza · 2024 - 2026",
    text: "Una etapa para profundizar en robótica, visión por computador y gráficos, y para trabajar con problemas más abiertos que los del grado.",
    tags: ["Robótica", "Visión por computador", "Inteligencia Artificial"]
  },
  fujikura: {
    type: "Prácticas",
    title: "Fujikura Automotive Europe",
    date: "Julio 2023 - Febrero 2024",
    text: "Trabajé en un proyecto de aprendizaje automático aplicado al mantenimiento predictivo de maquinaria, participando en distintas fases y gestionando tareas con bastante autonomía.",
    tags: ["Machine learning", "Mantenimiento predictivo", "Autonomía"]
  },
  bsh: {
    type: "Prácticas",
    title: "BSH Electrodomésticos España",
    date: "Marzo 2025 - Enero 2026",
    text: "Formé parte de un equipo profesional, con reuniones de seguimiento y entregas periódicas, mientras avanzaba en el Trabajo de Fin de Máster en colaboración con la empresa.",
    tags: ["Trabajo en equipo", "TFM", "Inteligencia Artificial"]
  },
  kpmg: {
    type: "Prácticas",
    title: "KPMG",
    date: "Junio 2026 - Julio 2026",
    text: "Desarrollé una aplicación basada en agentes de inteligencia artificial, tocando backend, frontend e integración entre la interfaz y los agentes.",
    tags: ["Agentes IA", "Backend", "Frontend"]
  },
  premio: {
    type: "Logro",
    title: "Segundo premio al Proyecto de Fin de Grado",
    date: "Junio 2025",
    text: "Reconocimiento a mi Trabajo de Fin de Grado: “Diagnóstico del cáncer de próstata mediante redes neuronales bayesianas”.",
    tags: ["TFG", "Redes bayesianas", "IA médica"]
  }
};

const detailType = document.querySelector("#detail-type");
const detailTitle = document.querySelector("#detail-title");
const detailDate = document.querySelector("#detail-date");
const detailText = document.querySelector("#detail-text");
const detailTags = document.querySelector("#detail-tags");
const timelineButtons = document.querySelectorAll(".timeline-bar");
const timelineScroll = document.querySelector(".timeline-scroll");

const scrollTimelineToYear = (year) => {
  if (!timelineScroll) return;

  const board = document.querySelector(".timeline-board");
  const styles = getComputedStyle(board);
  const yearWidth = parseFloat(styles.getPropertyValue("--year-width"));
  const startYear = 2014;

  timelineScroll.scrollLeft = Math.max(0, (year - startYear) * yearWidth);
};

requestAnimationFrame(() => scrollTimelineToYear(2020));

timelineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = timelineItems[button.dataset.item];
    if (!item) return;

    timelineButtons.forEach((current) => current.classList.remove("is-active"));
    button.classList.add("is-active");

    detailType.textContent = item.type;
    detailTitle.textContent = item.title;
    detailDate.textContent = item.date;
    detailText.textContent = item.text;
    detailTags.replaceChildren(...item.tags.map((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      return li;
    }));
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const skillChips = document.querySelectorAll(".skill-chip");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((current) => current.classList.remove("is-active"));
    button.classList.add("is-active");

    skillChips.forEach((chip) => {
      const categories = chip.dataset.categories.split(" ");
      const matches = filter === "all" || categories.includes(filter);
      chip.classList.toggle("is-dimmed", !matches);
    });
  });
});
