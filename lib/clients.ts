import { ClientConfig } from '@/types';
import fs from 'fs';
import path from 'path';

export function getClientConfig(slug: string): ClientConfig | null {
  try {
    const filePath = path.join(process.cwd(), 'src', 'data', 'clients', `${slug}.json`);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(fileContent) as ClientConfig;
  } catch (error) {
    return null;
  }
}

export function getAllClientSlugs(): string[] {
  try {
    const clientsDir = path.join(process.cwd(), 'src', 'data', 'clients');
    const files = fs.readdirSync(clientsDir);
    return files
      .filter(file => file.endsWith('.json'))
      .map(file => file.replace('.json', ''));
  } catch (error) {
    return [];
  }
}
