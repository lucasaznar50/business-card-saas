import Tesseract from 'tesseract.js';
import { storageService } from './storage.service';

export class OCRService {
  /**
   * Extract text from an image using OCR
   */
  async extractText(imagePath: string): Promise<string> {
    try {
      const fullPath = storageService.getFilePath(imagePath);
      const { data: { text } } = await Tesseract.recognize(fullPath, 'eng', {
        logger: (m) => {
          // Optional: log OCR progress
          if (m.status === 'recognizing text') {
            console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
          }
        },
      });
      return text;
    } catch (error) {
      console.error('OCR extraction failed:', error);
      throw new Error('Failed to extract text from image');
    }
  }

  /**
   * Extract email addresses from OCR text
   */
  extractEmails(text: string): string[] {
    // Email regex pattern
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    const emails = text.match(emailRegex) || [];
    
    // Remove duplicates and return
    return [...new Set(emails.map(email => email.toLowerCase()))];
  }

  /**
   * Extract phone numbers from OCR text
   */
  extractPhoneNumbers(text: string): string[] {
    // Phone regex patterns (handles various formats)
    const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
    const phones = text.match(phoneRegex) || [];
    return [...new Set(phones)];
  }

  /**
   * Extract website URLs from OCR text
   */
  extractWebsites(text: string): string[] {
    // Website regex pattern
    const websiteRegex = /(https?:\/\/)?(www\.)?[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}/g;
    const websites = text.match(websiteRegex) || [];
    return [...new Set(websites.map(url => {
      // Ensure URL starts with http:// or https://
      if (!url.startsWith('http')) {
        return `https://${url}`;
      }
      return url;
    }))];
  }

  /**
   * Extract contact name (first line or before email)
   */
  extractContactName(text: string): string | null {
    const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    // Look for name patterns (usually first line or before email)
    if (lines.length > 0) {
      const firstLine = lines[0];
      // If first line doesn't look like an email or phone, it might be a name
      if (!firstLine.includes('@') && !firstLine.match(/\d{3}/)) {
        return firstLine;
      }
    }
    
    return null;
  }

  /**
   * Extract company name (often appears before or after contact name)
   */
  extractCompany(text: string): string | null {
    const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    // Company often appears in the first few lines
    for (let i = 0; i < Math.min(3, lines.length); i++) {
      const line = lines[i];
      // Skip if it's an email, phone, or website
      if (!line.includes('@') && !line.match(/\d{3}/) && !line.includes('http')) {
        // If it's not the first line, it might be company
        if (i > 0) {
          return line;
        }
      }
    }
    
    return null;
  }

  /**
   * Process image and extract all business card information
   */
  async processBusinessCard(imagePath: string): Promise<{
    email?: string;
    phone?: string;
    website?: string;
    contactName?: string;
    company?: string;
    extractedText: string;
  }> {
    const extractedText = await this.extractText(imagePath);
    
    const emails = this.extractEmails(extractedText);
    const phones = this.extractPhoneNumbers(extractedText);
    const websites = this.extractWebsites(extractedText);
    const contactName = this.extractContactName(extractedText);
    const company = this.extractCompany(extractedText);

    return {
      email: emails[0] || undefined,
      phone: phones[0] || undefined,
      website: websites[0] || undefined,
      contactName: contactName || undefined,
      company: company || undefined,
      extractedText,
    };
  }
}

export const ocrService = new OCRService();

