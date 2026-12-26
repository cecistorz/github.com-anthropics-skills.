/** The newsletter needs the newsroom API (sign-ups are stored and sent there). */
export const newsletterEnabled = () => Boolean(process.env.HLJ_API_ORIGIN);
