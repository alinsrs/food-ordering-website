export function getUrl(file) {
    if (file instanceof File) {
        return URL.createObjectURL(file);   // NEW image
    }

    if (typeof file === 'string') {
        return process.env.NEXT_PUBLIC_MEDIA_URL + file; // EXISTING image
    }

    return '';
}