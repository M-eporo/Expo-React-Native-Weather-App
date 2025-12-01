import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { cacheData, cachedListData } from "../../types/cacheWeather";

const initialState: cachedListData = {
    cachedListData: []
}
const cachedListDataSlice = createSlice({
    name: "cachedList",
    initialState,
    reducers: {
        setCachedListState: (state, action: PayloadAction<cacheData[]>) => {
            state.cachedListData = action.payload;
        },
        deleteCachedListState: (state, action: PayloadAction<number>) => {
            state.cachedListData = state.cachedListData.filter(
                (cachedData) => cachedData?.id !== action.payload
            );
        }
    }
});

export const { setCachedListState, deleteCachedListState } = cachedListDataSlice.actions;
export default cachedListDataSlice.reducer;