// Import React
import { StyleSheet, View, Text } from 'react-native';

export default function Calendar() {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Calendário de Campanhas de Coletas</Text>

            {/* <View style={styles.sectionContent}>
                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><Lightbulb size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Educação e conscientização</Text></View>

                    <View style={styles.infoBoxContent}>
                        
                    </View>
                </View>
            </View> */}
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        gap: 32,
        paddingVertical: 32,
        paddingHorizontal: 16,
    },

    sectionTitle: {
        color: '#006432',
        fontWeight: 'bold',
        fontSize: 24,
        textAlign: 'center',
        lineHeight: 28,
    },

    sectionContent: {
        gap: 24,
    },

    infoBox: {
        backgroundColor: '#FFFFFF',
        gap: 18,
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E1F0EB',
        boxShadow: '0px 4px 8px 4px rgba(0, 100, 50, 0.15)',
    },

    infoBoxTitleContainer: {
        backgroundColor: '#F0FAF5',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 12,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#006432',
    },

    infoBoxTitle: {
        color: '#006432',
        flex: 1,
        fontWeight: 'bold',
        fontSize: 18,
        lineHeight: 24,
    },

    infoBoxContent: {
        gap: 16,
        paddingHorizontal: 4,
    },

    infoBoxText: {
        color: '#000000',
        fontSize: 16,
        textAlign: 'justify',
        lineHeight: 24,
    },
});