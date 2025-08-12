import { View, Text, Image } from 'react-native';

export default function CardProfile() {
    return (
        // card profile have image, name, email, phone, address
        <View className='flex items-center justify-center bg-white rounded-lg p-4'>
            <Image source={require('../assets/images/favicon.png')} />
            <Text>Name</Text>
            <Text>Email</Text>
            <Text>Phone</Text>
            <Text>Address</Text>
        </View>
    )
}