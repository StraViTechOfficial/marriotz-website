// Alt text for a project's photo. A stock photo never claims to be the job: it is named as representative,
// the same word the project page prints on the picture. The client's own photos are site photographs.
// photos/efc: finished EFC offices, sent by the founder for a job still under way, so they are representative too.
export const isStock = (src: string) => /^\/photos\/(stock|efc)\//.test(src);
export const photoAlt = (title: string, src: string, n = 0) => `${title}: ${isStock(src) ? "representative photo" : "site photograph"}${n ? ` ${n + 1}` : ""}`;
