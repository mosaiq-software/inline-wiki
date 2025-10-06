import { createKeyModel } from '@/persistence/keysPersistence';
import { KeyType } from '@mosaiq/ilw-common/types';
import { hash } from 'crypto';

export const createNewKey = (type: KeyType, projectId: string): string => {
    const key = `${type}-${crypto.randomUUID().replace(/-/g, '')}`;
    const hashedKey = hashKey(key);
    createKeyModel(hashedKey, projectId, type);
    return key;
};

const hashKey = (key: string): string => {
    return hash('sha256', key);
};
