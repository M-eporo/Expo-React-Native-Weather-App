import AntDesign from '@expo/vector-icons/AntDesign';
import { useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Input from "../../../../src/components/Input";
import { ResponseModal } from "../../../../src/components/ResponseModal";
import { regionService } from "../../../../src/services/regionService";
import { useAppDispatch, useAppSelector } from "../../../../src/store/hooks";
import { RootState } from "../../../../src/store/store";
import { getCachedWeather } from '../../../../src/services/cacheWeatherService';
import { refreshWeather } from '../../../../src/services/refreshWeatherService';
import { deleteCachedListState, setCachedListState } from '../../../../src/store/slices/cacheDataSlice';

type Rows = {
    id: number;
    region: string;
    temp_c: number | undefined;
    condition: string | undefined;
    max_temp: number | undefined;
    min_temp: number | undefined;
}

export default function ListScreen() {
    const [showModal, setShowModal] = useState(false);
    const navigation = useNavigation();
    const [rows, setRows] = useState<Rows[]>();
    const cacheData = useAppSelector((state:RootState) => state.cacheData.cachedListData);
    const dispatch = useAppDispatch();

    useEffect(() => {
        navigation.setOptions({
            headerBackVisible: true,
            headerTitleAlign: "center",
        });
    }, []);

    useEffect(() => {
        (async () => {
            //地域一覧取得
            const regions = await regionService.getRegions();

            const joined = await Promise.all(
                regions.map( async (region) => {
                    //cached_weatherテーブルから、payload、fetched_atを取得
                    const cache = await getCachedWeather(region.id);
                    return {
                        id: region.id,
                        region: region.region,
                        temp_c: cache?.payload?.current?.temp_c,
                        condition: cache?.payload?.current?.condition?.text,
                        max_temp: cache?.payload?.forecast?.forecastday[0]?.day?.maxtemp_c,
                        min_temp: cache?.payload?.forecast?.forecastday[0]?.day?.mintemp_c,
                    }
                })
            );
            //一覧を更新
            setRows(joined);
            dispatch(setCachedListState(joined));
            //画面表示後にバックグラウンドでキャッシュを更新
            await refreshWeather(regions);

            const updated = await Promise.all(
                regions.map(async (region) => {
                    
                    const cache = await getCachedWeather(region.id);
                    return {
                        id: region.id,
                        region: region.region,
                        temp_c: cache?.payload?.current?.temp_c,
                        condition: cache?.payload?.current?.condition?.text,
                        max_temp: cache?.payload?.forecast?.forecastday[0]?.day?.maxtemp_c,
                        min_temp: cache?.payload?.forecast?.forecastday[0]?.day?.mintemp_c,
                    }
                })
            );
            setRows(updated);
            dispatch(setCachedListState(joined));
        })()
    }, []);

    const handleDeletePress = async (id: number) => {
        try {
            await regionService.deleteRegion(id);
            dispatch(deleteCachedListState(id));
        } catch(error) {
            Alert.alert("Error", "Failed in deleting Registered region.");
            console.log(error);
        }
    };

    return (
        <View style={styles.container}>
            <View>
                <Input setShowModal={setShowModal}/>
            </View>
            
                <FlatList
                    style={styles.container}
                    data={cacheData}
                    renderItem={({ item }) => (
                        item && 
                        <View style={styles.flatListItem}>
                            <View>
                                <Text>id : {item.id}</Text>
                                <Text>{item.region}</Text>
                                <Text>{item.condition}</Text>
                            </View>
                            <View>
                                <Text>{item.temp_c}℃</Text>
                                <Text>MAX{item.max_temp}℃</Text>
                                <Text>MIN{item.min_temp}℃</Text>
                                <AntDesign name="delete" size={24} color="black" onPress={() => handleDeletePress(item.id)}/>
                            </View>
                        </View>
                        
                    )}
                    keyExtractor={(item) => String(item?.id)}
                />
            
            <ResponseModal showModal={showModal} setShowModal={setShowModal} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    flatListItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: "#aaa"
    }
})