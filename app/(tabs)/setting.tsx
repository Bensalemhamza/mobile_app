import { View, Text, FlatList, ScrollView, RefreshControl } from 'react-native';
import { useState } from 'react';

export default function List() {
    const [isRefreshing, setIsRefreshing] = useState(false);
    
    const dataArray = [
        {id: 1, text: 'First' },
        {id: 2, text: 'Second' },
        {id: 3, text: 'Third' }
    ];
    
    const handleRefresh = () => {
        setIsRefreshing(true);
        // Simulate refresh
        setTimeout(() => {
            setIsRefreshing(false);
        }, 1000);
    };
        
    return (
        <View style={{ flex: 1 }}>
            <ScrollView>
                {dataArray.map((item) => {
                    return (
                        <View key={item.id} style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                            <Text>{item.text}</Text>
                        </View>
                    );
                })}
            </ScrollView>
            
            <FlatList
                data={dataArray}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                    <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                        <Text>{item.text}</Text>
                    </View>
                )}
                refreshControl={
                    <RefreshControl 
                        refreshing={isRefreshing} 
                        onRefresh={handleRefresh} 
                    />
                }
            />
        </View>
    );
}   
