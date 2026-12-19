export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export type ExperienceHighlight = {
  lead?: string;
  text: string;
};

export type Experience = {
  id: string;
  start: string;
  end: string;
  startDateTime: string;
  endDateTime?: string;
  current?: boolean;
  title: string;
  company: string;
  location: string;
  highlights: ExperienceHighlight[];
  stack?: string[];
};

export type Education = {
  id: string;
  start: string;
  end: string;
  startDateTime: string;
  endDateTime: string;
  title: string;
  school: string;
  location: string;
  detail?: string;
};

export type SelectedResumeProject = {
  id: string;
  title: string;
  href: string;
  summary: string;
};

export type ResumeLocale = {
  lang: "en" | "no";
  name: string;
  subtitle: string;
  intro: string;
  printButtonLabel: string;
  experienceHeading: string;
  stackLabel: string;
  educationHeading: string;
  skillsHeading: string;
  projectsHeading: string;
  projectsCopy: string;
  projectsLinkLabel: string;
  contactHeading: string;
  contactCopy: string;
  experience: Experience[];
  education: Education[];
  skillGroups: SkillGroup[];
  selectedProjects: SelectedResumeProject[];
};

export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "");
}

export const resumeProfile = {
  name: "Eirik Breen",
  role: "Senior Systems Consultant",
  location: "Oslo, Norway",
  email: "me@eirikbreen.com",
  linkedin: "https://www.linkedin.com/in/eirik-breen",
  github: "https://github.com/ebreen",
  intro:
    "Systems and security infrastructure engineer with 8 years of experience running high-availability Linux environments across regulated enterprise, payments, and emergency healthcare. Most of my work sits at the hard boundary of production operations: redundant Thales HSM deployments, PCI DSS hardening and audits, FreeIPA/mTLS identity infrastructure, and Ansible automation. Inside my team, I also help drive practical, compliance-safe AI workflow adoption—focusing on how autonomous tooling can accelerate operations without weakening auditability or access control."
};

export const resumeLocales: Record<"en" | "no", ResumeLocale> = {
  en: {
    lang: "en",
    name: "Eirik Breen",
    subtitle: "Senior Systems Consultant · Security & Linux Infrastructure · Oslo, Norway",
    intro:
      "Systems and security infrastructure engineer with 8 years of experience running high-availability Linux environments across regulated enterprise, payments, and emergency healthcare. Most of my work sits at the hard boundary of production operations: redundant Thales HSM deployments, PCI DSS hardening and audits, FreeIPA/mTLS identity infrastructure, and Ansible automation. Inside my team, I also help drive practical, compliance-safe AI workflow adoption—focusing on how autonomous tooling can accelerate operations without weakening auditability or access control.",
    printButtonLabel: "Print / save PDF",
    experienceHeading: "Professional experience",
    stackLabel: "Daily stack",
    educationHeading: "Education",
    skillsHeading: "What I work with",
    projectsHeading: "Selected projects",
    projectsCopy: "Inspectable open-source and production utilities built outside client delivery.",
    projectsLinkLabel: "See all projects",
    contactHeading: "Get in touch",
    contactCopy: "Best reached by email. LinkedIn is there if you prefer that route.",
    experience: [
      {
        id: "orange-consultant",
        start: "Aug 2023",
        end: "Present",
        startDateTime: "2023-08",
        current: true,
        title: "Senior Systems Consultant, Service Delivery",
        company: "Orange Business (Basefarm)",
        location: "Oslo",
        highlights: [
          {
            lead: "Hardware Security & Cryptography",
            text: "Technical lead for a redundant Thales Network HSM deployment (payShield 10K / Luna S750) across geographically separated data centers, covering architecture, key ceremonies, client mTLS integration, and failover readiness."
          },
          {
            lead: "PCI DSS Linux Engineering",
            text: "Build, harden, and maintain PCI DSS-compliant RHEL environments, owning security baselines, network segmentation, identity/SSH proxy controls (FreeIPA), and evidence delivery across successful external audits."
          },
          {
            lead: "Automation & Observability",
            text: "Automate host provisioning, hardening baselines, and recurring operational workflows with Ansible and CI/CD pipelines; build and maintain audit-grade telemetry pipelines using Telegraf, Wazuh, Splunk, and Elastic Stack."
          },
          {
            lead: "Enterprise AI Adoption",
            text: "Contribute to an internal AI initiative translating frontier coding and ops agents into practical, policy-respecting workflows inside compliance-constrained delivery teams."
          },
          {
            lead: "Managed Container Operations",
            text: "Operate and support managed Kubernetes (K3s/MKS) customer environments using Argo CD, Cilium, and OpenBao/Vault for GitOps delivery and secrets management."
          }
        ],
        stack: [
          "RHEL",
          "Thales HSM",
          "PCI DSS",
          "FreeIPA",
          "mTLS / PKI",
          "NGINX",
          "Ansible",
          "Telegraf",
          "Splunk",
          "Wazuh",
          "Elastic Stack",
          "K3s / MKS",
          "Argo CD",
          "Cilium",
          "OpenBao"
        ]
      },
      {
        id: "orange-operations",
        start: "Oct 2021",
        end: "Aug 2023",
        startDateTime: "2021-10",
        endDateTime: "2023-08",
        title: "Senior Operations Technician, Operations Center",
        company: "Orange Business (Basefarm)",
        location: "Oslo",
        highlights: [
          {
            text: "Led high-severity incident response and root-cause troubleshooting across enterprise RHEL and Azure customer environments as a senior on a 24/7 rotating shift roster."
          },
          {
            text: "Executed controlled production changes and maintenance windows across regulated customer estates with strict uptime and change-control requirements."
          },
          {
            text: "Mentored ICT apprentices through their national trade exams and supervised intern students (Dec 2021–Dec 2022)."
          }
        ],
        stack: ["RHEL", "Azure", "Incident Response", "Change Management"]
      },
      {
        id: "hdo",
        start: "Aug 2018",
        end: "Jun 2021",
        startDateTime: "2018-08",
        endDateTime: "2021-06",
        title: "ICT Operations Engineer",
        company: "HDO — Helsetjenestens Driftsorganisasjon",
        location: "Gjøvik",
        highlights: [
          {
            text: "Maintained mission-critical emergency communications infrastructure (Nødnett) supporting AMK dispatch centers, out-of-hours clinics, and hospital A&E departments."
          },
          {
            text: "Executed remote and on-site security rollouts and operational troubleshooting under strict availability requirements; completed a two-year apprenticeship followed by a contract engineering role."
          }
        ],
        stack: ["Nødnett", "Emergency Healthcare Systems", "Security Rollouts", "Linux / Windows Ops"]
      }
    ],
    education: [
      {
        id: "fagbrev",
        start: "Nov 2018",
        end: "Sep 2020",
        startDateTime: "2018-11",
        endDateTime: "2020-09",
        title: "Trade certificate, ICT Service Worker",
        school: "HDO — Innlandet County Municipality",
        location: "Gjøvik",
        detail: "Passed with distinction (Meget godt bestått)."
      },
      {
        id: "vgs",
        start: "Aug 2016",
        end: "Nov 2018",
        startDateTime: "2016-08",
        endDateTime: "2018-11",
        title: "ICT with general university admissions",
        school: "Gjøvik Upper Secondary School",
        location: "Gjøvik",
        detail: "Information and communication technology, three-year programme."
      }
    ],
    skillGroups: [
      {
        id: "security",
        title: "Security, Identity & Compliance",
        items: [
          "PCI DSS",
          "Thales payShield 10K / Luna",
          "Key Ceremonies",
          "FreeIPA",
          "mTLS / PKI",
          "Linux Hardening",
          "Audit Logging"
        ]
      },
      {
        id: "linux",
        title: "Linux & Core Infrastructure",
        items: ["RHEL", "systemd", "Bash", "Python", "NGINX"]
      },
      {
        id: "automation",
        title: "Automation & Observability",
        items: [
          "Ansible",
          "Infrastructure as Code",
          "GitLab / GitHub / Azure DevOps",
          "Jenkins",
          "Telegraf",
          "Splunk",
          "Wazuh",
          "Elastic Stack"
        ]
      },
      {
        id: "containers",
        title: "Containers & Cloud",
        items: [
          "Azure",
          "Hybrid Infrastructure",
          "Kubernetes (K3s/MKS)",
          "Argo CD",
          "Cilium",
          "OpenBao / Vault"
        ]
      },
      {
        id: "ai",
        title: "AI Infrastructure & Tooling",
        items: [
          "Agentic Workflows",
          "MCP Servers",
          "Local Inference (llama.cpp)",
          "Agent Sandboxing & Guardrails"
        ]
      }
    ],
    selectedProjects: [
      {
        id: "cloudmount",
        title: "CloudMount",
        href: "https://github.com/ebreen/cloudmount",
        summary:
          "Menu-bar macOS storage utility mounting Backblaze B2 buckets as native Finder volumes through Apple's FSKit, without FUSE or kernel extensions."
      },
      {
        id: "modeltable",
        title: "ModelTable",
        href: "https://modeltable.dev",
        summary:
          "Live LLM pricing tracker scraping first-party and marketplace catalogs on a single zero-npm Cloudflare Worker with KV and edge caching."
      }
    ]
  },
  no: {
    lang: "no",
    name: "Eirik Breen",
    subtitle: "Senior systemkonsulent · Sikkerhet og Linux-infrastruktur · Oslo",
    intro:
      "System- og sikkerhetsingeniør med 8 års erfaring fra driftskritiske Linux-miljøer innen regulert virksomhet, betalingssystemer og akuttmedisin. Mesteparten av arbeidet mitt ligger i grensesnittet mellom drift og sikkerhet: redundante Thales HSM-leveranser, PCI DSS-herding og revisjoner, identitets- og mTLS-infrastruktur med FreeIPA, og Ansible-automatisering. I teamet mitt bidrar jeg også til å innføre praktiske, revisjonssikre AI-arbeidsflyter — med fokus på hvordan autonome verktøy kan effektivisere drift uten å svekke sporbarhet eller tilgangskontroll.",
    printButtonLabel: "Skriv ut / lagre PDF",
    experienceHeading: "Arbeidserfaring",
    stackLabel: "Daglig stack",
    educationHeading: "Utdanning",
    skillsHeading: "Det jeg jobber med",
    projectsHeading: "Utvalgte prosjekter",
    projectsCopy: "Åpne verktøy og produksjonsløsninger bygget ved siden av kundeoppdrag.",
    projectsLinkLabel: "Se alle prosjekter",
    contactHeading: "Ta kontakt",
    contactCopy: "Enklest å nå på e-post, eller via LinkedIn.",
    experience: [
      {
        id: "orange-consultant",
        start: "Aug 2023",
        end: "nå",
        startDateTime: "2023-08",
        current: true,
        title: "Senior systemkonsulent, Service Delivery",
        company: "Orange Business (Basefarm)",
        location: "Oslo",
        highlights: [
          {
            lead: "Maskinvaresikkerhet og kryptografi",
            text: "Teknisk prosjektleder for en redundant Thales Network HSM-leveranse (payShield 10K / Luna S750) på tvers av geografisk adskilte datasentre, inkludert arkitektur, nøkkelseremonier, mTLS-integrasjon og failover-testing."
          },
          {
            lead: "PCI DSS og Linux-sikkerhet",
            text: "Bygger, herder og drifter PCI DSS-kompatible RHEL-miljøer med ansvar for sikkerhetsgrunnlinjer, nettverkssegmentering, identitets- og SSH-proxykontroll (FreeIPA) og dokumentasjon gjennom vellykkede eksterne revisjoner."
          },
          {
            lead: "Automatisering og overvåking",
            text: "Automatiserer provisjonering, herdingsgrunnlinjer og gjentakende driftsoppgaver med Ansible og CI/CD-pipelines; bygger og vedlikeholder revisjonsklare telemetriløsninger med Telegraf, Wazuh, Splunk og Elastic Stack."
          },
          {
            lead: "AI i regulerte miljøer",
            text: "Bidrar i et internt AI-initiativ for å omsette kode- og driftsagenter til praktiske, regelverkssikre arbeidsflyter i leveranseteam med strenge compliance-krav."
          },
          {
            lead: "Drift av kontainerplattformer",
            text: "Drifter og følger opp administrerte Kubernetes-miljøer (K3s/MKS) for bedriftskunder med Argo CD, Cilium og OpenBao/Vault for GitOps og hemmelighetshåndtering."
          }
        ],
        stack: [
          "RHEL",
          "Thales HSM",
          "PCI DSS",
          "FreeIPA",
          "mTLS / PKI",
          "NGINX",
          "Ansible",
          "Telegraf",
          "Splunk",
          "Wazuh",
          "Elastic Stack",
          "K3s / MKS",
          "Argo CD",
          "Cilium",
          "OpenBao"
        ]
      },
      {
        id: "orange-operations",
        start: "Okt 2021",
        end: "Aug 2023",
        startDateTime: "2021-10",
        endDateTime: "2023-08",
        title: "Senior driftstekniker, Operations Center",
        company: "Orange Business (Basefarm)",
        location: "Oslo",
        highlights: [
          {
            text: "Ledet feilsøking og håndtering av kritiske hendelser på tvers av RHEL- og Azure-kundemiljøer som senior i en 24/7-turnus."
          },
          {
            text: "Gjennomførte kontrollerte produksjonsendringer og vedlikeholdsvinduer i regulerte kundemiljøer med strenge oppetids- og endringskrav."
          },
          {
            text: "Veiledet IKT-lærlinger frem mot fagprøven og fulgte opp studenter i praksis (des 2021–des 2022)."
          }
        ],
        stack: ["RHEL", "Azure", "Hendelseshåndtering", "Endringsstyring"]
      },
      {
        id: "hdo",
        start: "Aug 2018",
        end: "Jun 2021",
        startDateTime: "2018-08",
        endDateTime: "2021-06",
        title: "IKT-driftsingeniør",
        company: "HDO — Helsetjenestens Driftsorganisasjon",
        location: "Gjøvik",
        highlights: [
          {
            text: "Driftet samfunnskritisk nødkommunikasjonsinfrastruktur (Nødnett) for AMK-sentraler, legevakter og akuttmottak."
          },
          {
            text: "Gjennomførte sikkerhetsoppdateringer og feilsøking både eksternt og ute hos kunde under strenge krav til tilgjengelighet; to års læretid etterfulgt av engasjement etter bestått fagprøve."
          }
        ],
        stack: ["Nødnett", "Akuttmedisinske systemer", "Sikkerhetsoppdateringer", "Linux / Windows-drift"]
      }
    ],
    education: [
      {
        id: "fagbrev",
        start: "Nov 2018",
        end: "Sep 2020",
        startDateTime: "2018-11",
        endDateTime: "2020-09",
        title: "Fagbrev, IKT-servicefag",
        school: "HDO — Innlandet fylkeskommune",
        location: "Gjøvik",
        detail: "Meget godt bestått."
      },
      {
        id: "vgs",
        start: "Aug 2016",
        end: "Nov 2018",
        startDateTime: "2016-08",
        endDateTime: "2018-11",
        title: "IKT med generell studiekompetanse",
        school: "Gjøvik videregående skole",
        location: "Gjøvik",
        detail: "Treårig videregående løp i informasjons- og kommunikasjonsteknologi."
      }
    ],
    skillGroups: [
      {
        id: "security",
        title: "Sikkerhet, identitet og etterlevelse",
        items: [
          "PCI DSS",
          "Thales payShield 10K / Luna",
          "Nøkkelseremonier",
          "FreeIPA",
          "mTLS / PKI",
          "Linux-herding",
          "Revisjonslogging"
        ]
      },
      {
        id: "linux",
        title: "Linux og kjerneinfrastruktur",
        items: ["RHEL", "systemd", "Bash", "Python", "NGINX"]
      },
      {
        id: "automation",
        title: "Automatisering og overvåking",
        items: [
          "Ansible",
          "Infrastruktur som kode",
          "GitLab / GitHub / Azure DevOps",
          "Jenkins",
          "Telegraf",
          "Splunk",
          "Wazuh",
          "Elastic Stack"
        ]
      },
      {
        id: "containers",
        title: "Kontainere og sky",
        items: [
          "Azure",
          "Hybrid infrastruktur",
          "Kubernetes (K3s/MKS)",
          "Argo CD",
          "Cilium",
          "OpenBao / Vault"
        ]
      },
      {
        id: "ai",
        title: "AI-infrastruktur og verktøy",
        items: [
          "Agent-arbeidsflyter",
          "MCP-servere",
          "Lokal inferens (llama.cpp)",
          "Sandkassing og sikkerhetsrammer"
        ]
      }
    ],
    selectedProjects: [
      {
        id: "cloudmount",
        title: "CloudMount",
        href: "https://github.com/ebreen/cloudmount",
        summary:
          "macOS-verktøy i menylinjen som monterer Backblaze B2-bøtter som vanlige Finder-volumer via Apples FSKit, uten FUSE eller kjerneutvidelser."
      },
      {
        id: "modeltable",
        title: "ModelTable",
        href: "https://modeltable.dev",
        summary:
          "Sanntidsoversikt over LLM-priser som henter prisdata direkte fra leverandører og markedsplasser på én Cloudflare Worker med KV og edge-caching."
      }
    ]
  }
};
