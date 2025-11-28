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
        fontSize: 20,
        textAlign: 'center',
        lineHeight: 22,
    },

    sectionContent: {
        gap: 48,
    },

    infoBox: {
        gap: 24,
    },

    infoBoxTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    infoBoxTitle: {
        fontWeight: 'bold',
        fontSize: 18,
    },

    infoBoxContent: {
        gap: 16,
    },

    infoBoxText: {
        fontSize: 16,
        textAlign: 'justify',
        lineHeight: 22,
    },
});