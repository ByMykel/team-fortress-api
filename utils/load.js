export const load = async url => {
    const res = await fetch(url, { signal: AbortSignal.timeout(120000) });
    if (!res.ok) throw new Error(`Request failed with status ${res.status}: ${url}`);
    return res.json();
};
