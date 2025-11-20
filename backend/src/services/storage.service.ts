import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const mkdir = promisify(fs.mkdir);
const exists = promisify(fs.exists);

export class StorageService {
  private uploadsDir: string;

  constructor() {
    this.uploadsDir = process.env.UPLOADS_DIR || path.join(__dirname, '../../uploads');
  }

  async ensureUploadsDir() {
    const dirExists = await exists(this.uploadsDir);
    if (!dirExists) {
      await mkdir(this.uploadsDir, { recursive: true });
    }
  }

  /**
   * Save file to local storage
   * Returns the relative path that can be used in imageUrl
   * Note: Multer already saves the file, we just return the path
   */
  async saveFile(file: Express.Multer.File): Promise<string> {
    // Multer saves the file with the filename we set in diskStorage
    // Extract just the filename from the full path
    const filename = path.basename(file.path);
    return `/uploads/${filename}`;
  }

  /**
   * Get full file path for serving
   */
  getFilePath(relativePath: string): string {
    if (relativePath.startsWith('/uploads/')) {
      return path.join(this.uploadsDir, relativePath.replace('/uploads/', ''));
    }
    return path.join(this.uploadsDir, relativePath);
  }

  /**
   * Delete file from storage
   */
  async deleteFile(relativePath: string): Promise<void> {
    const filepath = this.getFilePath(relativePath);
    const fileExists = await exists(filepath);
    if (fileExists) {
      await promisify(fs.unlink)(filepath);
    }
  }

  /**
   * Future: This method can be replaced to use S3 or other cloud storage
   */
  async saveToCloud(file: Express.Multer.File): Promise<string> {
    // Placeholder for future S3 integration
    return this.saveFile(file);
  }
}

export const storageService = new StorageService();

