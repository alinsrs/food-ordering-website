import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";


export class MediaService {

    async saveFile(fileBuffer, originalName, folderPath) {
        const fullFolderPath = path.join('/var/www/food-ordering/', folderPath);

        if (!fs.existsSync(fullFolderPath)) {
            fs.mkdirSync(fullFolderPath, { recursive: true });
        }

        // Generate unique file name
        const ext = path.extname(originalName);
        const fileName = `${nanoid(16)}${ext}`;
        const filePath = path.join(fullFolderPath, fileName);

        await fs.promises.writeFile(filePath, fileBuffer);

        return path.join(folderPath, fileName);
    }
}
