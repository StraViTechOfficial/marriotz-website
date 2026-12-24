// Alt text for a project's photo. A stock photo never claims to be the job: it is named as representative,
// the same word the project page prints on the picture. The client's own photos are site photographs.
export const isStock = (src: string) => src.startsWith("/photos/stock/");
export const photoAlt = (title: string, src: string, n = 0) => `${title}: ${isStock(src) ? "representative photo" : "site photograph"}${n ? ` ${n + 1}` : ""}`;
