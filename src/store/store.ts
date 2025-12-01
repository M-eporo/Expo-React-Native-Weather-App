import { configureStore } from "@reduxjs/toolkit";
import cacheDataReducer from "./slices/cacheDataSlice";
import hourlyWeatherReducer from "./slices/hourlyWeatherSlice";
import weatherReducer from "./slices/topWeatherSlice";
import weeklyWeatherReducer from "./slices/weeklyWeatherSlice";
import initListReducer from "./slices/initListSlice";

export const store = configureStore({
  reducer: {
    currentData: weatherReducer, //state.currentData.currentWeather
    hourlyData: hourlyWeatherReducer,
    weeklyData: weeklyWeatherReducer,
    cacheData: cacheDataReducer,
    initData: initListReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
