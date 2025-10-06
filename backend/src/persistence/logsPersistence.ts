import { sequelize } from '@/utils/dbHelper';
import { LogMessage } from '@mosaiq/ilw-common/types';
import { DataTypes, Model } from 'sequelize';

class LogsModel extends Model {}
LogsModel.init(
    {
        logId: {
            type: DataTypes.STRING,
            primaryKey: true,
        },
        time: DataTypes.NUMBER,
        lvl: DataTypes.STRING,
        msg: DataTypes.STRING,
        projectId: DataTypes.STRING,
    },
    { sequelize, timestamps: false }
);

export const getLogsByProjectIdModel = async (projectId: string): Promise<LogMessage[]> => {
    return (await LogsModel.findAll({ where: { projectId } }))?.map((sec) => sec.toJSON()) as LogMessage[];
};

export const createLogModel = async (data: LogMessage): Promise<void> => {
    await LogsModel.create({ ...data });
};

export const deleteLogModel = async (id: string) => {
    return await LogsModel.destroy({ where: { logId: id } });
};
