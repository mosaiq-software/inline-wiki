import { sequelize } from '@/utils/dbHelper';
import { Key, KeyType } from '@mosaiq/ilw-common/types';
import { DataTypes, Model } from 'sequelize';

class KeysModel extends Model {}
KeysModel.init(
    {
        key: {
            type: DataTypes.STRING,
            primaryKey: true,
        },
        projectId: DataTypes.STRING,
        keyType: DataTypes.STRING,
        created: DataTypes.NUMBER,
    },
    { sequelize, timestamps: false }
);

export const getKeysForProjectModel = async (projectId: string, keyType: KeyType): Promise<Key[]> => {
    return (await KeysModel.findAll({ where: { projectId, keyType } }))?.map((sec) => sec.toJSON()) as Key[];
};

export const getKeyModel = async (key: string): Promise<Key | null> => {
    const found = await KeysModel.findOne({ where: { key } });
    return found ? (found.toJSON() as Key) : null;
};

export const createKeyModel = async (key: string, projectId: string, keyType: string): Promise<void> => {
    await KeysModel.create({ key, projectId, keyType, created: Date.now() });
};

export const deleteKeyModel = async (key: string) => {
    return await KeysModel.destroy({ where: { key } });
};
