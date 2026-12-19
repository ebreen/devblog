export type ProjectStatus = "soon" | "live" | "in-progress" | "open-source";
export type ProjectTier = "featured" | "archive";

export type Project = {
  id: string;
  title: string;
  tier: ProjectTier;
  category: string;
  categoryNo: string;
  status: ProjectStatus;
  summary: string;
  summaryNo: string;
  technologies: string[];
  /** Omitted while a repository is private or unreleased. */
  href?: string;
  linkLabel?: string;
  linkLabelNo?: string;
  pendingNoteEn?: string;
  pendingNoteNo?: string;
};

export const projects: Project[] = [
  {
    id: "cloudmount",
    title: "CloudMount",
    tier: "featured",
    category: "macOS storage utility",
    categoryNo: "macOS-lagringsverktøy",
    status: "open-source",
    summary:
      "macOS menu-bar utility mounting Backblaze B2 buckets as native Finder volumes via Apple's FSKit. Buckets behave like standard local folders—no FUSE dependency and no kernel extensions.",
    summaryNo:
      "macOS-verktøy i menylinjen som monterer Backblaze B2-bøtter som vanlige Finder-volumer via Apples FSKit. Bøttene fungerer som lokale mapper helt uten FUSE eller kjerneutvidelser.",
    technologies: ["swift", "fskit", "macos", "backblaze-b2"],
    href: "https://github.com/ebreen/cloudmount",
    linkLabel: "View repository",
    linkLabelNo: "Se kildekode"
  },
  {
    id: "modeltable",
    title: "ModelTable",
    tier: "featured",
    category: "LLM pricing tracker",
    categoryNo: "LLM-prisoversikt",
    status: "live",
    summary:
      "Live LLM pricing tracker scraping first-party provider pages and marketplace catalogs on one zero-npm Cloudflare Worker backed by KV and edge caching.",
    summaryNo:
      "Sanntidsoversikt over LLM-priser som henter prisdata direkte fra leverandører og markedsplasser på én Cloudflare Worker uten npm-avhengigheter, med KV og edge-caching.",
    technologies: ["cloudflare-workers", "kv", "edge-cache", "javascript"],
    href: "https://modeltable.dev",
    linkLabel: "Open modeltable.dev",
    linkLabelNo: "Åpne modeltable.dev"
  },
  {
    id: "parrot-windows",
    title: "Parrot for Windows",
    tier: "archive",
    category: "Windows utility",
    categoryNo: "Windows-verktøy",
    status: "open-source",
    summary:
      "Local push-to-talk dictation utility for Windows. Hold a shortcut to speak, release to transcribe locally on GPU (CUDA or Vulkan) or CPU, and insert text directly at the active cursor without audio leaving the machine.",
    summaryNo:
      "Lokalt trykk-og-snakk-dikteringsverktøy for Windows. Hold inne en hurtigtast for å snakke, slipp for lokal transkribering på GPU (CUDA eller Vulkan) eller CPU, og sett teksten rett inn ved markøren uten at lyd forlater maskinen.",
    technologies: ["windows", "csharp", "whisper", "cuda"],
    href: "https://github.com/ebreen/parrot-windows",
    linkLabel: "View repository",
    linkLabelNo: "Se kildekode"
  },
  {
    id: "pixelwitness",
    title: "PixelWitness",
    tier: "archive",
    category: "Browser extension",
    categoryNo: "Nettleserutvidelse",
    status: "in-progress",
    summary:
      "Chrome extension that inspects page images for signs of synthetic generation. Image decoding, local ONNX model inference, and metadata checks all execute in the browser so inspected files never leave the device.",
    summaryNo:
      "Chrome-utvidelse som analyserer bilder på nettsider for tegn på syntetisk generering. Bildeavkoding, lokal ONNX-inferens og metadatakontroller kjører i nettleseren slik at filene aldri forlater enheten.",
    technologies: ["chrome-extension", "onnx", "local-inference"],
    href: "https://github.com/ebreen/pixelwitness",
    linkLabel: "View repository",
    linkLabelNo: "Se kildekode"
  },
  {
    id: "shield-airplay",
    title: "Shield AirPlay",
    tier: "archive",
    category: "Android TV receiver",
    categoryNo: "Android TV-mottaker",
    status: "open-source",
    summary:
      "Open-source AirPlay receiver for NVIDIA Shield and Android TV supporting screen mirroring, HLS video, and local audio playback without ads, accounts, or analytics (GPLv3).",
    summaryNo:
      "Åpen AirPlay-mottaker for NVIDIA Shield og Android TV med skjermspeiling, HLS-video og lokal lydavspilling — helt uten reklame, brukerkontoer eller telemetri (GPLv3).",
    technologies: ["kotlin", "android-tv", "airplay", "nvidia-shield"],
    href: "https://github.com/ebreen/shield-airplay",
    linkLabel: "View repository",
    linkLabelNo: "Se kildekode"
  },
  {
    id: "baton",
    title: "Baton",
    tier: "archive",
    category: "macOS utility",
    categoryNo: "macOS-verktøy",
    status: "in-progress",
    summary:
      "Menu-bar status tray and keyboard inbox for local coding agents on macOS, grouping pending terminal prompts into one compact queue.",
    summaryNo:
      "Statusvisning i menylinjen og tastaturinnboks for lokale kodeagenter på macOS som samler ventende terminalspørsmål i én kompakt kø.",
    technologies: ["swift", "macos", "cli-agents"],
    pendingNoteEn: "Private repository",
    pendingNoteNo: "Privat kodelager"
  }
];

export const featuredProjects: Project[] = projects.filter((project) => project.tier === "featured");
export const archiveProjects: Project[] = projects.filter((project) => project.tier === "archive");

export function projectStatusLabel(status: ProjectStatus, lang: "en" | "no" = "en"): string {
  if (lang === "no") {
    switch (status) {
      case "soon":
        return "kommer snart";
      case "live":
        return "i drift";
      case "in-progress":
        return "under arbeid";
      case "open-source":
        return "åpen kildekode";
      default: {
        const _exhaustive: never = status;
        return _exhaustive;
      }
    }
  }

  switch (status) {
    case "soon":
      return "coming soon";
    case "live":
      return "live";
    case "in-progress":
      return "in progress";
    case "open-source":
      return "open source";
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

export function projectLinkLabel(project: Project, lang: "en" | "no" = "en"): string {
  if (lang === "no") {
    return project.linkLabelNo ?? "Se kildekode";
  }
  return project.linkLabel ?? "View repository";
}

/** Where a project points: its own site or repo, or its entry on the made page. */
export function projectHref(project: Project): string {
  return project.href ?? `/projects#${project.id}`;
}

export function isExternal(project: Project): boolean {
  return Boolean(project.href && /^https?:/.test(project.href));
}

export function formatProjectIndex(index: number, total = projects.length): string {
  return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}
