import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FavoriteRegion } from "../../types/favoriteRegion"

type InitListState = {
    initListState: FavoriteRegion[];
}

const initialState: InitListState = {
    initListState: []
};

const initListSlice = createSlice({
    name: "initList",
    initialState,
    reducers: {
        setInitListState: (state, action: PayloadAction<FavoriteRegion[]>) => {
            state.initListState = action.payload;
        }
    }
});

export const { setInitListState } = initListSlice.actions;
export default initListSlice.reducer;