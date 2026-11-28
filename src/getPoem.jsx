
import { useMutation } from '@tanstack/react-query';

async function fetchPoem(search) {
    const term = search.trim()
    const urlBase = `https://poetrydb.org/lines,random,linecount`;
    const q = encodeURIComponent(term);

    const response = await fetch(`${urlBase}/${q}:word;1;-35/author,title,lines`);

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === 404) {
        return [];
    }
    
    return data;
    
}

export function usePoem() {
    return useMutation({
        mutationFn: fetchPoem
    });
}