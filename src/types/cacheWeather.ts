export type cacheData = {
    id: number;
    region: string;
    temp_c: number | undefined;
    condition: string | undefined;
    max_temp: number | undefined;
    min_temp: number | undefined;
} | null;

export type cachedListData = {
    cachedListData: cacheData[];
}
export type cacheResponse = {
    location: {
        region: string;
    };
    current: {
        temp_c: number;
        condition: {
            text: string;
        }
    }
    forecast: {
        forecastday: {
            day: {
                maxtemp_c: number;
                mintemp_c: number;
            }
        }[]
    }
};