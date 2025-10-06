import { getKeysForProjectModel, getKeyModel } from '@/persistence/keysPersistence';
import { createLogModel, getLogsByProjectIdModel } from '@/persistence/logsPersistence';
import { LogMessage } from '@mosaiq/ilw-common/types';

export const addLog = async (logKey: string, logMessage: LogMessage) => {
    const project = await getKeyModel(logKey);
    if (!project) {
        throw new Error('Invalid log key');
    }
    logMessage.projectId = project.projectId;
    await createLogModel(logMessage);
};

export const getLogsForProject = async (projectId: string) => {
    return await getLogsByProjectIdModel(projectId);
};
