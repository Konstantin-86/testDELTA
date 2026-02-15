import type { ApiResponse } from "../types";
import mockData from '../data/mockData.json';

export const fetchTableData = async (): Promise<ApiResponse> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockData as ApiResponse);
        }, 500);
    });
};