export function manualSlugify(text) {
    return text
            .trim()                          // Remove whitespace from start/end
            .toLowerCase()                   // Convert to lowercase
            .replace(/\s+/g, '-')            // Replace spaces with hyphens
            .replace(/[^\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFFa-zA-Z0-9\-]/g, '') // Keep Persian, English, numbers, hyphens
            .replace(/--+/g, '-')            // Replace multiple hyphens with single hyphen
            .replace(/^-+|-+$/g, '');        // Remove leading/trailing hyphens
}
