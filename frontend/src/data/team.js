export const TEAM = {
  core: [
    { id: "core-team-1", w: 1050, h: 1400 },
    { id: "core-team-2", w: 1050, h: 1400 },
  ],
  trainers: { id: "trainers-team", w: 1170, h: 1400 },
  members: [
    { id: "devdas-shiravle", w: 1008, h: 1051, key: "devdas" },
    { id: "dipali-shiravle", w: 846, h: 1264, key: "dipali" },
    { id: "yash-v2", w: 1117, h: 1400, key: "yash" },
    { id: "varsha", w: 959, h: 1120, key: "varsha" },
    { id: "gorakh", w: 912, h: 1156, key: "gorakh" },
  ],
};

export function teamImg(id) {
  return {
    src: `/assets/img/${id}-1400.webp`,
    srcSet: `/assets/img/${id}-700.webp 700w, /assets/img/${id}-1400.webp 1400w`,
  };
}
