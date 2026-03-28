
export function getUrl (file) {
    if(file.id)
        return process.env.NEXT_MEDIA_URL + file.path
    else if(typeof file === 'string')
        return file
    else
        return URL.createObjectURL(file)
}


export async function getUserAuthStatus() {

}