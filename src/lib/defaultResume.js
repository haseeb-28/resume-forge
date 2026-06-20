// Resume data model.
// One flat object covers every section. Each list item carries its own id
// so the UI can add/remove/reorder without re-keying everything.

let idCounter = 0;
export function uid() {
  idCounter += 1;
  return `id_${Date.now()}_${idCounter}`;
}

export function emptyExperience() {
  return {
    id: uid(),
    role: "",
    company: "",
    location: "",
    start: "",
    end: "",
    current: false,
    bullets: [""],
  };
}

export function emptyEducation() {
  return {
    id: uid(),
    degree: "",
    school: "",
    location: "",
    start: "",
    end: "",
    detail: "",
  };
}

export function emptyCertification() {
  return {
    id: uid(),
    name: "",
    issuer: "",
    year: "",
  };
}

export function emptyProject() {
  return {
    id: uid(),
    name: "",
    description: "",
    link: "",
  };
}

export function defaultResume() {
  return {
    contact: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      website: "",
    },
    summary: "",
    experience: [emptyExperience()],
    skills: "",
    education: [emptyEducation()],
    certifications: [],
    projects: [],
  };
}
