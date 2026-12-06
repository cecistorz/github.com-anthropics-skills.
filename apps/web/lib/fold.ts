/** Lower-case and strip diacritics, so "turbilhao" finds "turbilhão". Shared by server and client. */
export const fold = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
