// Turns the list in projects.js into cards. You shouldn't need to edit this file.

if (typeof projects !== "undefined" && projects.length > 0) {
  const cards = document.getElementById("project-cards");

  for (const project of projects) {
    const card = document.createElement("article");
    card.className = "card project";

    const name = document.createElement("h3");
    name.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const details = document.createElement("div");
    details.append(description);

    if (project.more) {
      const more = document.createElement("p");
      more.textContent = project.more;
      details.append(more);
    }

    card.append(name, details);

    if (project.link) {
      const link = document.createElement("a");
      link.className = "card-link";
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Open " + project.name;
      details.append(link);

      if (project.linkNote) {
        const note = document.createElement("span");
        note.className = "link-note";
        note.textContent = project.linkNote;
        details.append(note);
      }
    }

    cards.append(card);
  }

  document.getElementById("projects").hidden = false;
}
