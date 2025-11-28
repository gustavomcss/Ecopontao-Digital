// Import React
import { StyleSheet, View, Text } from 'react-native';
import { Recycle } from 'lucide-react-native';

export default function Header() {
    return (
        <View style={styles.header}>
            <Recycle size={32} color="#006432" />
            <Text style={styles.headerText}>Ecopontão Digital</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#F0FAF5',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 16,
        paddingHorizontal: 16,
        boxShadow: '0px 8px 8px 0px rgba(0, 100, 50, 0.10)',
        zIndex: 10,
    },
    
    headerText: {
        color: '#000000',
        fontWeight: 'bold',
        fontSize: 24,
    },
});